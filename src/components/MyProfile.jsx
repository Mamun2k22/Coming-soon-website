import React, { useEffect, useMemo, useRef, useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useUser } from "../hooks/userContext";

const IMGBB_KEY =
  import.meta.env.VITE_IMGBB_KEY || "31cbdc0f8e62b64424c515941a8bfd73";

export default function MyProfile() {
  const { user, updateUser } = useUser();
  const token = useMemo(() => localStorage.getItem("token"), []);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // form state
  const [form, setForm] = useState({
    name: user?.name || "",
    mobile: user?.mobile || "",
    bio: user?.bio || "",
    email: user?.email || "",
    profileImage:
      user?.profileImage || "https://preline.co/assets/img/160x160/img1.jpg",
  });

  // image handling
  const [file, setFile] = useState(null);
  const inputRef = useRef(null);

  // fetch my profile (GET /api/users/profile)
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_APP_SERVER_URL}api/users/profile`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        if (!res.ok) throw new Error("Failed to fetch profile");
        const data = await res.json();
        const u = data?.user || {};
        setForm((p) => ({
          ...p,
          name: u.name || "",
          mobile: u.mobile || "",
          bio: u.bio || "",
          email: u.email || "",
          profileImage:
            u.profileImage || "https://preline.co/assets/img/160x160/img1.jpg",
        }));
      } catch (e) {
        console.error(e);
        toast.error("Couldn't load profile");
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  const onChange = (e) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const chooseFile = () => inputRef.current?.click();

  const onPick = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setForm((p) => ({ ...p, profileImage: URL.createObjectURL(f) })); // preview
  };

  const uploadToImgbb = async (blob) => {
    const fd = new FormData();
    fd.append("image", blob);
    const res = await fetch(
      `https://api.imgbb.com/1/upload?key=${encodeURIComponent(IMGBB_KEY)}`,
      { method: "POST", body: fd }
    );
    if (!res.ok) throw new Error("Image upload failed");
    const j = await res.json();
    return j?.data?.url;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);

      let imageUrl;
      if (file) {
        imageUrl = await uploadToImgbb(file);
      }

      const payload = {
        ...(form.name && { name: form.name }),
        ...(form.mobile && { mobile: form.mobile }),
        ...(form.bio && { bio: form.bio }),
        ...(imageUrl && { profileImage: imageUrl }),
      };

      if (!Object.keys(payload).length) {
        toast.info("Nothing to update");
        setSaving(false);
        return;
      }

      const res = await fetch(
        `${import.meta.env.VITE_APP_SERVER_URL}api/users/profile`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) throw new Error("Profile update failed");
      const data = await res.json();

      // keep latest token (if backend returns)
      if (data?.token) localStorage.setItem("token", data.token);
      if (data?.user) {
        updateUser(data.user);
        setForm((p) => ({
          ...p,
          profileImage:
            data.user.profileImage ||
            p.profileImage ||
            "https://preline.co/assets/img/160x160/img1.jpg",
        }));
      }

      toast.success("Profile updated successfully");
      setFile(null);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update profile. Try again.");
    } finally {
      setSaving(false);
    }
  };

  const onCancel = () => {
    setFile(null);
    // reload current profile (simple way)
    window.location.reload();
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-6xl p-6">
        <div className="animate-pulse h-36 rounded-2xl bg-slate-100 mb-6" />
        <div className="grid md:grid-cols-3 gap-6">
          <div className="h-64 rounded-2xl bg-slate-100" />
          <div className="md:col-span-2 h-64 rounded-2xl bg-slate-100" />
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-full px-4 py-6">
      {/* Cover header */}
      {/* <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#07ccf9] via-[#8cdbe2] to-[#64e5fc]">
        <div className="h-28 sm:h-32" />
        <div className="absolute inset-0 bg-black/10" />
      </div> */}

      {/* Card layout */}
      <div className="grid md:grid-cols-3 gap-4 -mt-6">
        {/* Profile card */}
        <div className="bg-white rounded-2xl shadow-sm border p-6">
          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <img
                src={form.profileImage}
                alt="avatar"
                className="h-24 w-24 rounded-full ring-4 ring-white object-cover shadow"
              />
              <button
                type="button"
                onClick={chooseFile}
                className="absolute bottom-0 right-0 inline-flex items-center justify-center h-8 w-8 rounded-full bg-sky-50 text-white shadow hover:bg-sky-100"
                title="Change photo"
              >
                ✎
              </button>
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={onPick}
              />
            </div>

            <h3 className="mt-3 text-lg font-semibold">{form.name || "User"}</h3>
            <p className="text-sm text-slate-500">{form.email || "—"}</p>

            <div className="mt-4 w-full">
              <Label>About</Label>
              <p className="text-sm text-slate-600 whitespace-pre-line min-h-[48px]">
                {form.bio || "Tell us something about you…"}
              </p>
            </div>
          </div>

          <div className="hidden lg:block mt-6 border-t pt-4 text-xs text-slate-500">
            Your personal information is only used to improve your experience.
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-2 bg-white rounded-2xl shadow-sm border p-6 mt-14 md:mt-0">
          <h2 className="text-lg font-semibold mb-1">Edit Profile</h2>
          <p className="text-sm text-slate-500 mb-5">
            Update your personal information and profile photo.
          </p>

          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field
                label="Name"
                name="name"
                value={form.name}
                onChange={onChange}
                autoComplete="name"
              />
              <Field
                label="Mobile"
                name="mobile"
                value={form.mobile}
                onChange={onChange}
                autoComplete="tel"
              />
              <Field label="Email (read-only)" value={form.email} readOnly />
              <Field label="Company (optional)" placeholder="—" readOnly />
            </div>

            <div>
              <Label>About me</Label>
              <textarea
                name="bio"
                rows={4}
                value={form.bio}
                onChange={onChange}
                placeholder="Write something about yourself"
                className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={chooseFile}
                className="inline-flex items-center px-4 py-2 rounded-xl border bg-white hover:bg-slate-50 text-sm"
              >
                Upload Photo
              </button>
              {file && (
                <span className="text-xs text-slate-500">
                  {file.name} selected
                </span>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl text-white text-sm font-medium bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-60"
              >
                {saving ? "Saving…" : "Update Profile"}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="px-5 py-2 rounded-xl border text-sm hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      <ToastContainer />
    </div>
  );
}

/* ---------- tiny UI atoms ---------- */
function Label({ children }) {
  return (
    <label className="block text-sm font-medium text-slate-700">{children}</label>
  );
}

function Field({ label, readOnly, ...rest }) {
  return (
    <div>
      <Label>{label}</Label>
      <input
        type="text"
        readOnly={readOnly}
        {...rest}
        className={`mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${
          readOnly ? "bg-slate-50 text-slate-500" : ""
        }`}
      />
    </div>
  );
}
