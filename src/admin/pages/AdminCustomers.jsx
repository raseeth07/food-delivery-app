import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { firestore } from "../../firebase";
import { toast } from "react-hot-toast";
import { MdPeople, MdEmail, MdPhone, MdLocationOn, MdHistory } from "react-icons/md";
import { Loader } from "../../components";
import { formatCurrency } from "../../utils/helpers";
import { onSnapshot, collection, query, orderBy } from "firebase/firestore";

const sampleCustomers = [
    {
        id: "SAMPLE-VIP-01",
        name: "Lord Sterling",
        phone: "555-0011",
        address: "7 Royal Terrace, Citadel",
        totalSpent: 450,
        orderCount: 15,
        lastOrder: new Date().toISOString()
    },
    {
        id: "SAMPLE-VIP-02",
        name: "Lady Genevieve",
        phone: "555-0822",
        address: "12 Rose Garden, West Wing",
        totalSpent: 280,
        orderCount: 8,
        lastOrder: new Date(Date.now() - 86400000).toISOString()
    }
];

const AdminCustomers = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!firestore) {
            setCustomers(sampleCustomers);
            setLoading(false);
            return;
        }

        const q = query(collection(firestore, "orders"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const customerMap = {};
            snapshot.docs.forEach(doc => {
                const data = doc.data();
                const userId = data.userId || "guest";
                if (!customerMap[userId]) {
                    customerMap[userId] = {
                        id: userId,
                        name: data.customer?.name || "Anonymous Patron",
                        phone: data.customer?.phone || "N/A",
                        address: data.customer?.address || "N/A",
                        totalSpent: 0,
                        orderCount: 0,
                        lastOrder: data.createdAt
                    };
                }
                customerMap[userId].totalSpent += data.totalAmount || 0;
                customerMap[userId].orderCount += 1;
            });
            setCustomers(Object.values(customerMap).sort((a, b) => b.totalSpent - a.totalSpent));
            setLoading(false);
        }, (error) => {
            console.error("Firestore error:", error);
            setCustomers(sampleCustomers);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);


    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h2 className="text-4xl font-serif font-black uppercase tracking-luxury text-gold">Customer Registry</h2>
                <p className="text-secondaryText italic">Insight into your most loyal patrons.</p>
            </div>

            {loading ? <Loader /> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {customers.map((customer, i) => (
                        <motion.div
                            key={customer.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.05 }}
                            className="luxury-card p-8 flex flex-col gap-6 relative overflow-hidden group"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -mr-10 -mt-10 group-hover:bg-accent/10 transition-all duration-700" />

                            <div className="flex items-start justify-between">
                                <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-3xl text-accent shadow-sm">
                                    <MdPeople />
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] uppercase font-black tracking-widest text-accent mb-1">Status</p>
                                    <span className="px-3 py-1 bg-accent text-primary rounded-full text-[10px] font-black uppercase tracking-widest shadow-gold">VIP Member</span>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-serif font-black text-gold uppercase tracking-wider mb-2">{customer.name}</h3>
                                <div className="flex items-center gap-2 text-xs text-secondaryText">
                                    <MdPhone className="text-accent" />
                                    <span>{customer.phone}</span>
                                </div>
                                <div className="flex items-start gap-2 text-xs text-secondaryText mt-1">
                                    <MdLocationOn className="text-accent shrink-0 mt-0.5" />
                                    <span className="italic">"{customer.address}"</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-accent/10">
                                <div>
                                    <p className="text-[8px] uppercase font-black tracking-tighter text-secondaryText/60 mb-1">Total Contribution</p>
                                    <p className="text-lg font-black text-accent">{formatCurrency(customer.totalSpent)}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[8px] uppercase font-black tracking-tighter text-secondaryText/60 mb-1">Royal Visits</p>
                                    <p className="text-lg font-black text-gold">{customer.orderCount} Orders</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 mt-2 text-[10px] uppercase font-black tracking-[0.2em] text-accent/40">
                                <MdHistory />
                                <span>Last Transaction: {new Date(customer.lastOrder).toLocaleDateString()}</span>
                            </div>
                        </motion.div>
                    ))}

                    {customers.length === 0 && (
                        <div className="col-span-full luxury-card p-20 text-center">
                            <p className="text-secondaryText uppercase tracking-widest italic opacity-50">No patrons recorded in the grand archives yet.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminCustomers;
