import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { firestore } from "../../firebase";
import { toast } from "react-hot-toast";
import { MdShoppingCart, MdAccessTime, MdCheckCircle, MdDirectionsRun, MdDelete, MdRemoveRedEye, MdClose } from "react-icons/md";
import { Loader } from "../../components";
import { formatCurrency } from "../../utils/helpers";
import { onSnapshot, collection, query, orderBy, doc, updateDoc, deleteDoc } from "firebase/firestore";

const statuses = [
    { id: "pending", label: "Pending", icon: <MdAccessTime />, color: "yellow-500" },
    { id: "preparing", label: "Preparing", icon: <MdDirectionsRun />, color: "blue-500" },
    { id: "delivered", label: "Delivered", icon: <MdCheckCircle />, color: "green-500" },
];

const sampleOrders = [
    {
        id: "ORDER-SAMPLE-001",
        customer: { name: "Imperial Guest", phone: "555-0199", address: "123 Royal Ave, Palace District" },
        items: [
            { title: "Double Patty Burger", qty: 2, price: 19 },
            { title: "Margherita Pizza", qty: 1, price: 22 }
        ],
        totalAmount: 60,
        status: "preparing",
        createdAt: new Date().toISOString()
    },
    {
        id: "ORDER-SAMPLE-002",
        customer: { name: "Noble Patron", phone: "555-0122", address: "456 Gold Street, Elite Heights" },
        items: [{ title: "Seafood Pizza", qty: 1, price: 35 }],
        totalAmount: 35,
        status: "pending",
        createdAt: new Date(Date.now() - 3600000).toISOString()
    }
];

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [isDemo, setIsDemo] = useState(false);

    useEffect(() => {
        if (!firestore) {
            setOrders(sampleOrders);
            setIsDemo(true);
            setLoading(false);
            return;
        }

        const q = query(collection(firestore, "orders"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const orderList = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));
            setOrders(orderList);
            setLoading(false);
        }, (error) => {
            console.error("Firestore error:", error);
            setOrders(sampleOrders);
            setIsDemo(true);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    const updateStatus = async (orderId, newStatus) => {
        if (isDemo) {
            setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
            if (selectedOrder?.id === orderId) setSelectedOrder(prev => ({ ...prev, status: newStatus }));
            toast.success("Demo: Status updated locally.");
            return;
        }

        try {
            await updateDoc(doc(firestore, "orders", orderId), { status: newStatus });
            toast.success(`Order status updated to ${newStatus}`);
        } catch (error) {
            toast.error("Update failed.");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this order record permanently?")) {
            if (isDemo) {
                setOrders(prev => prev.filter(o => o.id !== id));
                if (selectedOrder?.id === id) setSelectedOrder(null);
                toast.success("Demo: Order removed.");
                return;
            }

            try {
                await deleteDoc(doc(firestore, "orders", id));
                toast.success("Order deleted.");
                if (selectedOrder?.id === id) setSelectedOrder(null);
            } catch (error) {
                toast.error("Delete failed.");
            }
        }
    };

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h2 className="text-4xl font-serif font-black uppercase tracking-luxury text-gold">Order Management</h2>
                <p className="text-secondaryText italic">Oversee all royal transactions and logistics.</p>
            </div>

            {loading ? <Loader /> : (
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                    {/* Orders List */}
                    <div className="xl:col-span-8 flex flex-col gap-4">
                        {orders.map((order) => (
                            <motion.div
                                key={order.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`luxury-card p-6 cursor-pointer group transition-all ${selectedOrder?.id === order.id ? 'border-accent ring-1 ring-accent/30 bg-accent/5' : ''}`}
                                onClick={() => setSelectedOrder(order)}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${order.status === 'delivered' ? 'bg-green-500/10 text-green-500' : 'bg-accent/10 text-accent'}`}>
                                            <MdShoppingCart />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg text-gold uppercase tracking-widest leading-none mb-1">
                                                Order #{order.id.slice(-6).toUpperCase()}
                                            </h4>
                                            <p className="text-[10px] text-secondaryText uppercase tracking-widest">
                                                {order.customer?.name} • {new Date(order.createdAt).toLocaleString()}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="text-right">
                                            <p className="text-accent font-black text-xl leading-none mb-1">{formatCurrency(order.totalAmount)}</p>
                                            <span className={`text-[10px] px-3 py-1 rounded-full uppercase font-black tracking-widest border border-current bg-transparent ${order.status === 'delivered' ? 'text-green-500' : order.status === 'preparing' ? 'text-blue-400' : 'text-yellow-500'}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <div className="flex gap-2">
                                            <button onClick={(e) => { e.stopPropagation(); setSelectedOrder(order); }} className="w-10 h-10 rounded-full border border-accent/20 flex items-center justify-center text-accent hover:bg-accent hover:text-primary transition-all shadow-sm">
                                                <MdRemoveRedEye />
                                            </button>
                                            <button onClick={(e) => { e.stopPropagation(); handleDelete(order.id); }} className="w-10 h-10 rounded-full border border-red-500/20 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm">
                                                <MdDelete />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        {orders.length === 0 && (
                            <div className="luxury-card p-20 text-center">
                                <p className="text-secondaryText uppercase tracking-widest italic opacity-50">No orders found in the grand ledger.</p>
                            </div>
                        )}
                    </div>

                    {/* Order Details Panel */}
                    <div className="xl:col-span-4 self-start sticky top-32">
                        <AnimatePresence mode="wait">
                            {selectedOrder ? (
                                <motion.div
                                    key={selectedOrder.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="luxury-card p-8 flex flex-col gap-8 border-accent/40 bg-accent/5 backdrop-blur-xl"
                                >
                                    <div className="flex justify-between items-start border-b border-accent/10 pb-6">
                                        <div>
                                            <h3 className="text-2xl font-serif font-black text-gold uppercase tracking-luxury">Details</h3>
                                            <p className="text-[10px] text-secondaryText uppercase tracking-widest">Order Info</p>
                                        </div>
                                        <button onClick={() => setSelectedOrder(null)} className="text-secondaryText hover:text-gold transition-all">
                                            <MdClose size={24} />
                                        </button>
                                    </div>

                                    <div className="flex flex-col gap-6">
                                        <section className="flex flex-col gap-2">
                                            <h5 className="text-[10px] uppercase font-black tracking-widest text-accent/60">Customer Essence</h5>
                                            <div className="bg-black/20 p-4 rounded-2xl border border-accent/5">
                                                <p className="font-bold text-gold uppercase tracking-wider">{selectedOrder.customer?.name}</p>
                                                <p className="text-xs text-secondaryText mb-2 italic">"{selectedOrder.customer?.address}"</p>
                                                <div className="flex items-center gap-2 text-xs text-accent">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                                                    {selectedOrder.customer?.phone}
                                                </div>
                                            </div>
                                        </section>

                                        <section className="flex flex-col gap-2">
                                            <h5 className="text-[10px] uppercase font-black tracking-widest text-accent/60">Requested Items</h5>
                                            <div className="flex flex-col gap-3">
                                                {selectedOrder.items?.map((item, i) => (
                                                    <div key={i} className="flex justify-between items-center text-sm border-b border-accent/5 pb-2">
                                                        <div className="flex gap-3">
                                                            <span className="text-accent font-black">x{item.qty}</span>
                                                            <span className="text-secondaryText uppercase tracking-wider">{item.title}</span>
                                                        </div>
                                                        <span className="font-bold text-gold">{formatCurrency(item.price * item.qty)}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="flex justify-between items-center mt-4 pt-4 border-t-2 border-accent/10">
                                                <span className="font-serif font-black text-gold uppercase tracking-widest">Total Tribute</span>
                                                <span className="text-2xl font-black text-accent">{formatCurrency(selectedOrder.totalAmount)}</span>
                                            </div>
                                        </section>

                                        <section className="flex flex-col gap-4">
                                            <h5 className="text-[10px] uppercase font-black tracking-widest text-accent/60">Execution Status</h5>
                                            <div className="grid grid-cols-3 gap-2">
                                                {statuses.map(s => (
                                                    <button
                                                        key={s.id}
                                                        onClick={() => updateStatus(selectedOrder.id, s.id)}
                                                        className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${selectedOrder.status === s.id
                                                            ? 'bg-accent text-primary border-accent shadow-gold'
                                                            : 'bg-black/20 text-secondaryText border-accent/10 hover:border-accent/30'
                                                            }`}
                                                    >
                                                        <span className="text-xl">{s.icon}</span>
                                                        <span className="text-[8px] uppercase font-black tracking-widest">{s.label}</span>
                                                    </button>
                                                ))}
                                            </div>
                                        </section>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="luxury-card p-10 flex flex-col items-center justify-center text-center border-dashed opacity-40">
                                    <MdRemoveRedEye size={48} className="text-accent mb-4" />
                                    <h4 className="font-serif uppercase tracking-widest text-gold">Selection Required</h4>
                                    <p className="text-[10px] text-secondaryText uppercase tracking-widest mt-2 px-10">Select an order from the ledger to view its full manifestation.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminOrders;
