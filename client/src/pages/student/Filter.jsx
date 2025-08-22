import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import React, { useState } from "react";

const categories = [
  { id: "Next JS", label: "Next JS" },
  { id: "Data Science", label: "Data Science" },
  { id: "Frontend Development", label: "Frontend Development" },
  { id: "Fullstack Development", label: "Fullstack Development" },
  { id: "MERN Stack Development", label: "MERN Stack Development" },
  { id: "Backend Development", label: "Backend Development" },
  { id: "Javascript", label: "Javascript" },
  { id: "Python", label: "Python" },
  { id: "Docker", label: "Docker" },
  { id: "MongoDB", label: "MongoDB" },
  { id: "HTML", label: "HTML" },
];


const Filter = ({ handleFilterChange }) => {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortByPrice, setSortByPrice] = useState("");

  const handleCategoryChange = (categoryId) => {
    setSelectedCategories((prevCategories) => {
      const newCategories = prevCategories.includes(categoryId)
        ? prevCategories.filter((id) => id !== categoryId)
        : [...prevCategories, categoryId];

        handleFilterChange(newCategories, sortByPrice);
        return newCategories;
    });
  };

  const selectByPriceHandler = (selectedValue) => {
    setSortByPrice(selectedValue);
    handleFilterChange(selectedCategories, selectedValue);
  }
  return (
    <div className="w-full space-y-6">
      {/* Sort Section */}
      <div className="space-y-4">
        <h2 className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Sort Options
        </h2>
        <div className="space-y-3">
          <Label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Sort by Price
          </Label>
          <Select onValueChange={selectByPriceHandler}>
            <SelectTrigger className="w-full h-12 bg-white dark:bg-gray-700 border-2 border-gray-200 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500 rounded-xl transition-colors">
              <SelectValue placeholder="Choose sorting option" className="text-gray-600 dark:text-gray-300" />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-2 border-gray-200 dark:border-gray-600">
              <SelectGroup>
                <SelectLabel className="font-semibold text-gray-700 dark:text-gray-300 px-3 py-2">
                  Sort by Price
                </SelectLabel>
                <SelectItem 
                  value="low" 
                  className="py-3 px-3 hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer rounded-lg mx-1"
                >
                  💰 Low to High
                </SelectItem>
                <SelectItem 
                  value="high" 
                  className="py-3 px-3 hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer rounded-lg mx-1"
                >
                  💎 High to Low
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Separator className="bg-gradient-to-r from-blue-200 to-purple-200 dark:from-blue-800 dark:to-purple-800 h-0.5" />
      
      {/* Categories Section */}
      <div className="space-y-4">
        <h2 className="font-bold text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Categories
        </h2>
        <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
          {categories.map((category) => (
            <div 
              key={category.id}
              className="flex items-center space-x-3 p-3 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors cursor-pointer group"
            >
              <Checkbox
                id={category.id}
                onCheckedChange={() => handleCategoryChange(category.id)}
                className="w-5 h-5 border-2 border-gray-300 dark:border-gray-600 data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-blue-600 data-[state=checked]:to-purple-600 data-[state=checked]:border-transparent"
              />
              <Label 
                htmlFor={category.id}
                className="text-sm font-medium text-gray-700 dark:text-gray-300 leading-relaxed cursor-pointer flex-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
              >
                {category.label}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filter;
