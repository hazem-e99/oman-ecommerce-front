"use client";

import { useState, useEffect } from "react";
import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminHeader from "@/components/admin/AdminHeader";
import AdminRouteGuard from "@/components/admin/AdminRouteGuard";
import ConfirmModal from "@/components/admin/ConfirmModal";
import { ToastProvider, useToast } from "@/components/admin/ToastProvider";
import { adminApi } from "@/services/adminApi";
import { FaPlus, FaEdit, FaTrash, FaTag } from "react-icons/fa";

interface Coupon {
  _id: string;
  name: string;
  expire: string;
  discount: number;
  createdAt?: string;
}

const blank = { name: "", expire: "", discount: 0 };

function CouponsContent() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Coupon | null>(null);
  const [deleting, setDeleting] = useState<Coupon | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState<string | null>(null);
  const toast = useToast();

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await adminApi.getAllCoupons();
      setCoupons(res?.data || []);
    } catch (e: any) {
      setError(e.message || "Failed to load coupons");
    } finally {
      setLoading(false);
    }
  };

  const openCreate = () => {
    setForm(blank);
    setEditing(null);
    setShowForm(true);
  };

  const openEdit = (c: Coupon) => {
    setForm({
      name: c.name,
      expire: c.expire ? c.expire.slice(0, 10) : "",
      discount: c.discount,
    });
    setEditing(c);
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) { toast.error("Validation", "Coupon name is required"); return; }
    if (!form.expire) { toast.error("Validation", "Expiry date is required"); return; }
    if (form.discount < 1 || form.discount > 100) { toast.error("Validation", "Discount must be between 1 and 100"); return; }

    setSaving(true);
    try {
      const payload = { name: form.name.toUpperCase(), expire: form.expire, discount: Number(form.discount) };
      if (editing) {
        await adminApi.updateCoupon(editing._id, payload);
        toast.success("Updated", `Coupon "${payload.name}" updated`);
      } else {
        await adminApi.createCoupon(payload);
        toast.success("Created", `Coupon "${payload.name}" created`);
      }
      setShowForm(false);
      setEditing(null);
      fetchData();
    } catch (e: any) {
      toast.error("Error", e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deleting) return;
    const target = deleting;
    setDeleting(null);
    try {
      await adminApi.deleteCoupon(target._id);
      setCoupons(prev => prev.filter(c => c._id !== target._id));
      toast.success("Deleted", `Coupon "${target.name}" removed`);
    } catch (e: any) {
      toast.error("Error", e.message);
      fetchData();
    }
  };

  const isExpired = (expire: string) => new Date(expire) < new Date();

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c5a059]/50 transition-colors";

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-white">
      <AdminHeader onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <AdminSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 p-5 lg:p-8">

          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-black">Coupons</h1>
              <p className="text-gray-500 text-sm mt-1">{coupons.length} coupons total</p>
            </div>
            {!showForm && (
              <button onClick={openCreate}
                className="flex items-center gap-2 bg-[#c5a059] hover:bg-[#e6c35f] text-[#0a0f1a] px-4 py-2.5 rounded-xl font-black text-sm transition-all">
                <FaPlus className="w-3.5 h-3.5" /> Add Coupon
              </button>
            )}
          </div>

          {error && (
            <div className="mb-6 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400 flex items-center justify-between">
              <span>{error}</span>
              <button onClick={() => setError(null)} className="font-bold">×</button>
            </div>
          )}

          {showForm && (
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 mb-8">
              <h2 className="text-lg font-black mb-6">{editing ? "Edit Coupon" : "New Coupon"}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Code</label>
                  <input
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value.toUpperCase() })}
                    placeholder="e.g. SUMMER20"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Expiry Date</label>
                  <input
                    type="date"
                    value={form.expire}
                    onChange={e => setForm({ ...form, expire: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest block mb-2">Discount (%)</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={form.discount}
                    onChange={e => setForm({ ...form, discount: Number(e.target.value) })}
                    className={inputClass}
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleSave} disabled={saving}
                  className="bg-[#c5a059] hover:bg-[#e6c35f] text-[#0a0f1a] px-6 py-2.5 rounded-xl font-black text-sm disabled:opacity-50">
                  {saving ? "Saving..." : editing ? "Update" : "Create"}
                </button>
                <button onClick={() => { setShowForm(false); setEditing(null); }}
                  className="bg-white/5 text-gray-400 hover:bg-white/10 px-6 py-2.5 rounded-xl font-bold text-sm">
                  Cancel
                </button>
              </div>
            </div>
          )}

          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => <div key={i} className="h-16 bg-white/[0.02] border border-white/5 rounded-xl animate-pulse" />)}
            </div>
          ) : coupons.length === 0 ? (
            <div className="text-center py-20 text-gray-600">
              <FaTag className="w-10 h-10 mx-auto mb-3 opacity-20" />
              <p className="font-bold">No coupons yet. Add your first coupon.</p>
            </div>
          ) : (
            <div className="bg-white/[0.02] border border-white/5 rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left px-5 py-4 font-black text-gray-500 text-xs uppercase tracking-wider">Code</th>
                    <th className="text-left px-5 py-4 font-black text-gray-500 text-xs uppercase tracking-wider">Discount</th>
                    <th className="text-left px-5 py-4 font-black text-gray-500 text-xs uppercase tracking-wider">Expires</th>
                    <th className="text-left px-5 py-4 font-black text-gray-500 text-xs uppercase tracking-wider">Status</th>
                    <th className="px-5 py-4" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {coupons.map(coupon => (
                    <tr key={coupon._id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-4">
                        <span className="font-black text-[#c5a059] tracking-widest text-sm bg-[#c5a059]/10 px-3 py-1.5 rounded-lg">
                          {coupon.name}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className="font-black text-white text-lg">{coupon.discount}%</span>
                      </td>
                      <td className="px-5 py-4 text-gray-400 text-xs">
                        {new Date(coupon.expire).toLocaleDateString("en-GB")}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-xs font-black px-2.5 py-1 rounded-full ${
                          isExpired(coupon.expire)
                            ? "bg-red-500/10 text-red-400"
                            : "bg-emerald-500/10 text-emerald-400"
                        }`}>
                          {isExpired(coupon.expire) ? "Expired" : "Active"}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => openEdit(coupon)}
                            className="w-8 h-8 flex items-center justify-center bg-[#c5a059]/10 text-[#c5a059] rounded-lg hover:bg-[#c5a059]/20 transition-colors">
                            <FaEdit className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={() => setDeleting(coupon)}
                            className="w-8 h-8 flex items-center justify-center bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500/20 transition-colors">
                            <FaTrash className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </main>
      </div>

      <ConfirmModal
        isOpen={!!deleting}
        title="Delete Coupon"
        message={`Delete coupon "${deleting?.name}"? It will no longer be usable at checkout.`}
        confirmText="Delete"
        cancelText="Cancel"
        onConfirm={handleDelete}
        onCancel={() => setDeleting(null)}
        isDanger
      />
    </div>
  );
}

export default function CouponsPage() {
  return (
    <ToastProvider>
      <AdminRouteGuard>
        <CouponsContent />
      </AdminRouteGuard>
    </ToastProvider>
  );
}
