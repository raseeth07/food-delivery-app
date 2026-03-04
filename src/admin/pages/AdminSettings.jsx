
import { motion } from "framer-motion";
import { MdSettings, MdNotifications, MdSecurity, MdPayment, MdLanguage, MdSave } from "react-icons/md";
import { Button } from "../../components";

const AdminSettings = () => {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h2 className="text-4xl font-serif font-black uppercase tracking-luxury text-gold">System Configuration</h2>
                <p className="text-secondaryText italic">Calibrate the core foundations of your empire.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Navigation */}
                <div className="lg:col-span-1 flex flex-col gap-4">
                    <div className="luxury-card p-4 flex flex-col gap-2 bg-accent/5">
                        {[
                            { icon: <MdSettings />, label: "General", active: true },
                            { icon: <MdNotifications />, label: "Notifications", active: false },
                            { icon: <MdSecurity />, label: "Security & Privacy", active: false },
                            { icon: <MdPayment />, label: "Payment Systems", active: false },
                            { icon: <MdLanguage />, label: "Localization", active: false },
                        ].map((item, i) => (
                            <button
                                key={i}
                                className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all uppercase text-xs font-black tracking-widest ${item.active ? 'bg-accent text-primary shadow-gold' : 'text-secondaryText hover:bg-accent/10 hover:text-gold'}`}
                            >
                                <span className="text-2xl">{item.icon}</span>
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <div className="luxury-card p-8 flex flex-col items-center text-center gap-4 border-dashed">
                        <div className="w-12 h-12 rounded-full border border-accent/20 flex items-center justify-center text-accent animate-pulse">
                            <MdSettings />
                        </div>
                        <p className="text-[10px] text-secondaryText uppercase tracking-widest leading-relaxed">
                            System Version 2.0.4<br />
                            Royal Estate Edition
                        </p>
                    </div>
                </div>

                {/* Form */}
                <div className="lg:col-span-2">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="luxury-card p-10 flex flex-col gap-8"
                    >
                        <div className="border-b border-accent/10 pb-6">
                            <h3 className="text-2xl font-serif font-black text-gold uppercase tracking-widest">General Settings</h3>
                            <p className="text-[10px] text-secondaryText uppercase tracking-[0.2em] mt-1">Foundational preferences</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase font-black tracking-widest text-secondaryText">Estate Name</label>
                                <input className="input" defaultValue="The Royal Feast" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase font-black tracking-widest text-secondaryText">Support Contact</label>
                                <input className="input" defaultValue="imperial@feast.com" />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase font-black tracking-widest text-secondaryText">Currency Manifest</label>
                                <select className="input">
                                    <option>USD ($)</option>
                                    <option>EUR (€)</option>
                                    <option>GBP (£)</option>
                                </select>
                            </div>
                            <div className="flex flex-col gap-2">
                                <label className="text-[10px] uppercase font-black tracking-widest text-secondaryText">Business Operations</label>
                                <div className="flex items-center gap-4 mt-2">
                                    <div className="w-12 h-6 bg-accent rounded-full relative cursor-pointer shadow-gold">
                                        <div className="absolute right-1 top-1 w-4 h-4 bg-primary rounded-full" />
                                    </div>
                                    <span className="text-xs text-gold uppercase font-bold tracking-widest">Open for Service</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col gap-2 mt-4">
                            <label className="text-[10px] uppercase font-black tracking-widest text-secondaryText">Estate Description</label>
                            <textarea className="input min-h-[120px] py-4 rounded-[2rem]" defaultValue="The most exquisite delivery service in the realm, catering to noble tastes and royal cravings." />
                        </div>

                        <div className="flex justify-end pt-6 border-t border-accent/10">
                            <Button styles="flex items-center gap-2 px-10">
                                <MdSave className="text-xl" /> Persist Configuration
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
