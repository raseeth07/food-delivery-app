import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MdTrendingUp, MdAttachMoney, MdShoppingBag, MdPeople } from "react-icons/md";
import { firestore } from "../../firebase";
import { formatCurrency } from "../../utils/helpers";
import { Loader } from "../../components";
import { onSnapshot, collection, query, orderBy } from "firebase/firestore";

const StatCard = ({ title, value, icon, color }) => (
    <div className="luxury-card p-6 flex items-center justify-between group">
        <div>
            <p className="text-secondaryText text-xs uppercase tracking-[0.2em] mb-1">{title}</p>
            <h3 className="text-3xl font-serif font-black text-gold group-hover:scale-110 transition-transform origin-left duration-500">{value}</h3>
        </div>
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-accent/10 text-accent border border-accent/20 group-hover:bg-accent group-hover:text-primary transition-all duration-500 shadow-sm`}>
            {icon}
        </div>
    </div>
);

const sampleRecent = [
    { id: "S-101", name: "Lord Sterling", amount: 154, time: new Date().toISOString() },
    { id: "S-102", name: "Lady Genevieve", amount: 89, time: new Date(Date.now() - 500000).toISOString() },
    { id: "S-103", name: "Sir Richard", amount: 210, time: new Date(Date.now() - 1200000).toISOString() },
];

const AdminDashboard = () => {
    const [stats, setStats] = useState([
        { title: "Total Revenue", value: "...", icon: <MdAttachMoney />, color: "accent" },
        { title: "Total Orders", value: "...", icon: <MdShoppingBag />, color: "accent" },
        { title: "Active Patrons", value: "...", icon: <MdPeople />, color: "accent" },
        { title: "Growth Rate", value: "...", icon: <MdTrendingUp />, color: "accent" },
    ]);
    const [recentSales, setRecentSales] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!firestore) {
            setStats([
                { title: "Total Revenue", value: formatCurrency(12450), icon: <MdAttachMoney />, color: "accent" },
                { title: "Total Orders", value: "142", icon: <MdShoppingBag />, color: "accent" },
                { title: "Active Patrons", value: "88", icon: <MdPeople />, color: "accent" },
                { title: "Growth Rate", value: "+15.2%", icon: <MdTrendingUp />, color: "accent" },
            ]);
            setRecentSales(sampleRecent);
            setLoading(false);
            return;
        }

        const q = query(collection(firestore, "orders"), orderBy("createdAt", "desc"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            let totalRevenue = 0;
            const patrons = new Set();
            const recent = [];

            snapshot.docs.forEach((doc, index) => {
                const data = doc.data();
                totalRevenue += data.totalAmount || 0;
                patrons.add(data.userId || "guest");
                if (index < 5) {
                    recent.push({
                        id: doc.id,
                        name: data.customer?.name || "Patron",
                        amount: data.totalAmount,
                        time: data.createdAt
                    });
                }
            });

            setStats([
                { title: "Total Revenue", value: formatCurrency(totalRevenue), icon: <MdAttachMoney />, color: "accent" },
                { title: "Total Orders", value: snapshot.docs.length.toString(), icon: <MdShoppingBag />, color: "accent" },
                { title: "Active Patrons", value: patrons.size.toString(), icon: <MdPeople />, color: "accent" },
                { title: "Growth Rate", value: "+15.2%", icon: <MdTrendingUp />, color: "accent" },
            ]);
            setRecentSales(recent);
            setLoading(false);
        }, (error) => {
            console.error("Dashboard listen error:", error);
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);


    if (loading) return <Loader />;

    return (
        <div className="flex flex-col gap-10">
            <div className="flex flex-col gap-2">
                <h2 className="text-4xl font-serif font-black uppercase tracking-luxury text-gold">Grand Dashboard</h2>
                <p className="text-secondaryText italic">Welcome back to your royal command center.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <StatCard {...stat} />
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
                <div className="luxury-card p-8 group overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -mr-10 -mt-10" />
                    <h4 className="text-xl mb-6 font-serif uppercase tracking-widest text-gold border-b border-accent/10 pb-4">Recent Sales</h4>
                    <div className="flex flex-col gap-4">
                        {recentSales.map((sale, i) => (
                            <div key={sale.id} className="flex items-center justify-between p-4 rounded-2xl hover:bg-accent/5 border border-transparent hover:border-accent/10 transition-all group/item">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-black">
                                        {sale.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm text-gold uppercase tracking-wider">{sale.name}</p>
                                        <p className="text-[10px] text-secondaryText uppercase tracking-widest">
                                            {new Date(sale.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </p>
                                    </div>
                                </div>
                                <p className="text-accent font-black text-lg">{formatCurrency(sale.amount)}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="luxury-card p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -mr-10 -mt-10" />
                    <h4 className="text-xl mb-6 font-serif uppercase tracking-widest text-gold border-b border-accent/10 pb-4">Revenue Focus</h4>
                    <div className="flex flex-col gap-8 pt-4">
                        {['Royal Burgers', 'Imperial Pizzas', 'Deluxe Biriyani'].map((cat, i) => (
                            <div key={cat} className="flex flex-col gap-3">
                                <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em] text-secondaryText">
                                    <span className="text-gold">{cat}</span>
                                    <span className="text-accent">{[85, 62, 45][i]}% performance</span>
                                </div>
                                <div className="h-2 bg-primary border border-accent/10 rounded-full overflow-hidden p-[1px]">
                                    <motion.div
                                        className="h-full bg-accent rounded-full shadow-gold"
                                        initial={{ width: 0 }}
                                        animate={{ width: `${[85, 62, 45][i]}%` }}
                                        transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-10 p-6 bg-accent/5 border border-accent/10 rounded-2xl">
                        <p className="text-[10px] text-secondaryText uppercase tracking-widest mb-2 italic">Strategic Insight</p>
                        <p className="text-xs text-gold uppercase font-bold tracking-wider leading-relaxed">
                            "Revenue is trending upwards by 12% this week. Consider promoting the 'Imperial Pizzas' collection for maximum yield."
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
