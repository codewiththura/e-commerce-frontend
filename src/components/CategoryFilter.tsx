interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export const CategoryFilter = ({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) => {
  return (
    <div className="flex flex-wrap gap-2 border-b border-neutral-200 pb-4 mb-6">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`px-4 py-2 text-sm font-medium border ${selectedCategory == category ? "bg-rose-100 border-rose-300 text-rose-800" : "bg-white border-neutral-200 text-neutral-700 hover:bg-neutral-50"}`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};
