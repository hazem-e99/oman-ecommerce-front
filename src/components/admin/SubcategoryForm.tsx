"use client";

import { useState, useEffect, useRef } from "react";
import { Subcategory, Category } from "@/services/clientApi";
import LoadingSpinner from "./LoadingSpinner";
import { FaUpload, FaTimes } from "react-icons/fa";

interface SubcategoryFormProps {
  subcategory?: Subcategory;
  categories: Category[];
  onSubmit: (data: globalThis.FormData) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
  allSubcategories?: Subcategory[];
}

export default function SubcategoryForm({
  subcategory,
  categories,
  onSubmit,
  onCancel,
  loading = false,
}: SubcategoryFormProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (subcategory) {
      setName(subcategory.name || "");
      setCategory(
        typeof subcategory.category === "string"
          ? subcategory.category
          : (subcategory.category as any)?._id || ""
      );
      setImagePreview(subcategory.image || "");
    }
  }, [subcategory]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const clearImage = () => {
    setImageFile(null);
    setImagePreview(subcategory?.image || "");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Subcategory name is required";
    if (!category) newErrors.category = "Category is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const fd = new globalThis.FormData();
    fd.append("name", name.trim());
    fd.append("category", category);
    if (imageFile) fd.append("image", imageFile);

    await onSubmit(fd);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Subcategory Name *
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((p) => ({ ...p, name: "" }));
          }}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary ${errors.name ? "border-red-500" : "border-gray-300"}`}
          placeholder="Enter subcategory name"
        />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
      </div>

      {/* Category */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
          Parent Category *
        </label>
        <select
          id="category"
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            if (errors.category) setErrors((p) => ({ ...p, category: "" }));
          }}
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/50 focus:border-primary ${errors.category ? "border-red-500" : "border-gray-300"}`}
        >
          <option value="">Select a category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
        {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category}</p>}
      </div>

      {/* Image Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Image
        </label>
        <div className="flex items-start gap-4">
          {/* Preview */}
          {imagePreview && (
            <div className="relative w-24 h-24 flex-shrink-0">
              <img
                src={imagePreview}
                alt="preview"
                className="w-24 h-24 object-cover rounded-lg border border-gray-200"
                onError={(e) => { (e.target as HTMLImageElement).src = "/placeholder.svg"; }}
              />
              {imageFile && (
                <button
                  type="button"
                  onClick={clearImage}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                >
                  <FaTimes className="w-2.5 h-2.5" />
                </button>
              )}
            </div>
          )}

          {/* Upload button */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 border-2 border-dashed border-gray-300 rounded-lg p-4 cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors flex flex-col items-center justify-center gap-2 min-h-[6rem]"
          >
            <FaUpload className="text-gray-400 w-5 h-5" />
            <span className="text-sm text-gray-500">
              {imageFile ? imageFile.name : "Click to upload image"}
            </span>
            <span className="text-xs text-gray-400">PNG, JPG, WEBP up to 10MB</span>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </div>
      </div>

      {/* Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-primary text-white rounded-lg hover:opacity-90 transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {loading && <LoadingSpinner size="sm" />}
          {subcategory ? "Update Subcategory" : "Create Subcategory"}
        </button>
      </div>
    </form>
  );
}
