import { categoryData } from "../../data/staticData";

function MenuFilter({ category, setCategory }) {
  return (
    <div className="w-full rounded-xl border border-darkGray p-[20px] md:w-[280px] ">
      <h3 className="mb-[10px] text-xl font-bold">Categories</h3>

      <ul className="rounded-xl border border-white/10 bg-gray/40 backdrop-blur-sm p-[10px]">
        {categoryData.map((c) => {
          const Icon = c.icon;
          return (
            <li
              key={c.id}
              className={`mb-[5px] flex cursor-pointer items-center gap-[10px] rounded-xl border-b border-white/5 ${category === c.category ? "bg-yellow text-primary font-extrabold" : "text-textColor hover:bg-white/5"
                } px-[10px] py-[8px] transition-all`}
              onClick={() => setCategory(c.category)}
            >
              <Icon className="text-xl font-bold" />
              {c.title}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default MenuFilter;
