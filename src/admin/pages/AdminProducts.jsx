
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { firestore, storage } from "../../firebase";
import { collection, addDoc, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { toast } from "react-hot-toast";
import { categoryData } from "../../data/staticData";
import { MdAdd, MdDelete, MdEdit, MdClose, MdImage, MdSearch } from "react-icons/md";
import { Loader, Button } from "../../components";

const AdminProducts = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(false);
    const [view, setView] = useState("list");
    const [searchTerm, setSearchTerm] = useState("");
    const [formData, setFormData] = useState({
        title: "",
        price: "",
        category: "burger",
        image: "",
    });
    const [imageFile, setImageFile] = useState(null);
    const [editingId, setEditingId] = useState(null);

    const fetchItems = async () => {
        setLoading(true);
        try {
            if (!firestore) return;
            const querySnapshot = await getDocs(collection(firestore, "menu items"));
            const itemList = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                ...doc.data(),
            }));
            setItems(itemList);
        } catch (error) {
            console.error("Error fetching items: ", error);
            toast.error("Failed to fetch menu items.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        if (e.target.files[0]) setImageFile(e.target.files[0]);
    };

    const uploadImage = async (file) => {
        if (!file) return null;
        const storageRef = ref(storage, `menu-items/${Date.now()}-${file.name}`);
        await uploadBytes(storageRef, file);
        return await getDownloadURL(storageRef);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            let imageUrl = formData.image;
            if (imageFile) imageUrl = await uploadImage(imageFile);

            const itemData = {
                ...formData,
                price: parseFloat(formData.price),
                image: imageUrl,
                updatedAt: new Date().toISOString()
            };

            if (editingId) {
                await updateDoc(doc(firestore, "menu items", editingId), itemData);
                toast.success("Item updated successfully!");
            } else {
                await addDoc(collection(firestore, "menu items"), { ...itemData, createdAt: new Date().toISOString() });
                toast.success("Item added successfully!");
            }

            resetForm();
            fetchItems();
        } catch (error) {
            console.error("Error saving item: ", error);
            toast.error("Failed to save item.");
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({ title: "", price: "", category: "burger", image: "" });
        setImageFile(null);
        setEditingId(null);
        setView("list");
    };

    const handleDelete = async (id) => {
        if (window.confirm("Delete this masterpiece?")) {
            setLoading(true);
            try {
                await deleteDoc(doc(firestore, "menu items", id));
                toast.success("Item removed from collection.");
                fetchItems();
            } catch (error) {
                toast.error("Failed to delete.");
            } finally {
                setLoading(false);
            }
        }
    };

    const filteredItems = items.filter(item =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const allCategories = [
        ...new Set([
            ...categoryData.filter(c => c.category !== 'all').map(c => c.category),
            "biriyani", "curry", "dessert", "noodles", "porota", "rice", "juice"
        ]),
    ];

    return (
        <div className="flex flex-col gap-8">
            <div className="flex justify-between items-end">
                <div className="flex flex-col gap-2">
                    <h2 className="text-4xl font-serif font-black uppercase tracking-luxury text-gold">Menu Management</h2>
                    <p className="text-secondaryText italic">Curate your royal menu items here.</p>
                </div>

                {view === "list" ? (
                    <Button onClick={() => setView("form")} styles="flex items-center gap-2">
                        <MdAdd className="text-xl" /> Create New
                    </Button>
                ) : (
                    <Button onClick={resetForm} variation="outline" styles="flex items-center gap-2">
                        <MdClose className="text-xl" /> Cancel
                    </Button>
                )}
            </div>

            <AnimatePresence mode="wait">
                {view === "list" ? (
                    <motion.div
                        key="list"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col gap-6"
                    >
                        <div className="flex items-center gap-4 bg-black/40 border border-accent/20 rounded-2xl px-6 py-3 max-w-md">
                            <MdSearch className="text-2xl text-accent" />
                            <input
                                type="text"
                                placeholder="Search collection..."
                                className="bg-transparent border-none outline-none w-full text-gold placeholder:text-secondaryText"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        {loading ? <Loader /> : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                {filteredItems.map((item) => (
                                    <div key={item.id} className="luxury-card !p-0 group overflow-hidden">
                                        <div className="h-48 relative bg-primary/40 p-4">
                                            <img src={item.image} alt={item.title} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" />
                                            <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded text-[10px] text-accent font-black uppercase tracking-widest border border-accent/20">
                                                {item.category}
                                            </div>
                                        </div>
                                        <div className="p-5 flex flex-col gap-4">
                                            <div className="flex justify-between items-start">
                                                <h4 className="font-serif font-black text-gold truncate flex-1 uppercase tracking-wider">{item.title}</h4>
                                                <span className="text-accent font-black">${item.price}</span>
                                            </div>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => { setFormData(item); setEditingId(item.id); setView("form"); }}
                                                    className="flex-1 py-3 rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400 hover:bg-blue-500 hover:text-white transition-all text-xs font-black uppercase tracking-widest"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="flex-1 py-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white transition-all text-xs font-black uppercase tracking-widest"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </motion.div>
                ) : (
                    <motion.div
                        key="form"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="max-w-3xl mx-auto w-full luxury-card p-10"
                    >
                        <h3 className="text-2xl font-serif font-black text-center text-gold mb-10 uppercase tracking-luxury">
                            {editingId ? "Update Masterpiece" : "Define New Item"}
                        </h3>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="flex flex-col gap-6 md:col-span-1">
                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] uppercase font-black tracking-widest text-secondaryText">Title</label>
                                    <input name="title" value={formData.title} onChange={handleInputChange} required className="input" placeholder="Imperial Burger" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] uppercase font-black tracking-widest text-secondaryText">Price</label>
                                    <input type="number" step="0.01" name="price" value={formData.price} onChange={handleInputChange} required className="input" placeholder="25.00" />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] uppercase font-black tracking-widest text-secondaryText">Category</label>
                                    <select name="category" value={formData.category} onChange={handleInputChange} className="input">
                                        {allCategories.map(cat => <option key={cat} value={cat}>{cat.toUpperCase()}</option>)}
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col gap-6">
                                <div className="flex flex-col gap-2">
                                    <label className="text-[10px] uppercase font-black tracking-widest text-secondaryText">Visual Representation</label>
                                    <div className="flex flex-col gap-4">
                                        <label className="flex items-center justify-center gap-3 w-full py-4 border-2 border-dashed border-accent/20 rounded-2xl cursor-pointer hover:border-accent/60 transition-all bg-black/20 group">
                                            <MdImage className="text-3xl text-accent/40 group-hover:text-accent" />
                                            <span className="text-sm font-bold uppercase tracking-widest text-accent/60 group-hover:text-gold">
                                                {imageFile ? imageFile.name : "Choose Excellence"}
                                            </span>
                                            <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                                        </label>

                                        <div className="relative">
                                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-accent/10"></div></div>
                                            <div className="relative flex justify-center text-[10px] uppercase tracking-[0.4em] font-black text-secondaryText"><span className="bg-primary px-2">OR</span></div>
                                        </div>

                                        <input name="image" value={formData.image} onChange={handleInputChange} className="input" placeholder="Direct Image URL" />
                                    </div>
                                </div>

                                <div className="flex-1 min-h-[160px] luxury-card !p-2 flex items-center justify-center relative bg-black/40">
                                    {(imageFile || formData.image) ? (
                                        <img src={imageFile ? URL.createObjectURL(imageFile) : formData.image} alt="Preview" className="h-full w-full object-contain drop-shadow-gold" />
                                    ) : (
                                        <p className="text-[8px] uppercase tracking-widest text-secondaryText/40 italic">Preview will appear here</p>
                                    )}
                                </div>
                            </div>

                            <div className="md:col-span-2 pt-6">
                                <Button type="submit" disabled={loading} styles="w-full py-6">
                                    {loading ? "COMMITTING TO ESTATE..." : (editingId ? "UPDATE RECORD" : "INDUCT INTO COLLECTION")}
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminProducts;
