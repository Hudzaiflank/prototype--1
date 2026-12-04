import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { teacherApi } from "../../services/api/teacherApi";

export function TeacherListPage() {
  const [teachers, setTeachers] = useState([]);
  const [error, setError] = useState("");
  const [importing, setImporting] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [importCredentials, setImportCredentials] = useState([]);
  const [success, setSuccess] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [pendingDeleteTeacher, setPendingDeleteTeacher] = useState(null);
  useEffect(() => {
    teacherApi
      .list()
      .then(({ data }) => {
        const result = data.data;
        setTeachers(Array.isArray(result) ? result : (result?.rows ?? []));
      })
      .catch(() => setError("Daftar guru belum dapat dimuat."));
  }, []);
  const previewFile = async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    setSelectedFile(file);
    setPreview(null);
    setImportCredentials([]);
    setError("");
    setSuccess("");
    try {
      const { data } = await teacherApi.previewImport(file);
      setPreview(data.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ?? "File belum dapat dipreview.",
      );
    } finally {
      event.target.value = "";
    }
  };
  const confirmImport = async () => {
    if (!selectedFile || !preview?.valid) return;
    setImporting(true);
    setError("");
    try {
      const { data } = await teacherApi.import(selectedFile);
      setSuccess(`${data.data.count} guru berhasil ditambahkan.`);
      setImportCredentials(data.data.credentials ?? []);
      setSelectedFile(null);
      setPreview(null);
      const { data: listResponse } = await teacherApi.list();
      const result = listResponse.data;
      setTeachers(Array.isArray(result) ? result : (result?.rows ?? []));
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ?? "Guru belum dapat di-import.",
      );
    } finally {
      setImporting(false);
    }
  };
  const downloadTemplate = async () => {
    try {
      const { data } = await teacherApi.template();
      const url = URL.createObjectURL(data);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "template-guru.xlsx";
      anchor.click();
      URL.revokeObjectURL(url);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ?? "Template belum dapat diunduh.",
      );
    }
  };
  const removeTeacher = (teacherId) => {
    const teacher = teachers.find((item) => item.id === teacherId);
    if (!teacher) return;
    setPendingDeleteTeacher(teacher);
  };

  const confirmDeleteTeacher = async () => {
    if (!pendingDeleteTeacher) return;
    setDeletingId(pendingDeleteTeacher.id);
    setError("");
    setSuccess("");
    try {
      await teacherApi.remove(pendingDeleteTeacher.id);
      setTeachers((current) =>
        current.filter((teacher) => teacher.id !== pendingDeleteTeacher.id),
      );
      setSuccess("Guru berhasil dihapus permanen.");
      setPendingDeleteTeacher(null);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ?? "Guru belum dapat dihapus.",
      );
    } finally {
      setDeletingId(null);
    }
  };
  return (
    <section className="space-y-6" aria-labelledby="teachers-title">
      {pendingDeleteTeacher ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-rose-400/40 bg-slate-950 p-6 shadow-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-rose-300">
              Konfirmasi hapus
            </p>
            <h2 className="mt-3 text-2xl font-bold text-white">
              Hapus guru permanen?
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-300">
              Guru{" "}
              <span className="font-semibold text-amber-200">
                {pendingDeleteTeacher.fullName}
              </span>{" "}
              akan dihapus secara permanen dari sekolah ini. Tindakan ini tidak
              bisa dibatalkan.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                className="rounded-lg border border-slate-600 px-4 py-2 text-sm font-medium text-slate-200"
                type="button"
                onClick={() => setPendingDeleteTeacher(null)}
              >
                Batal
              </button>
              <button
                className="rounded-lg bg-rose-500 px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                type="button"
                onClick={confirmDeleteTeacher}
                disabled={deletingId === pendingDeleteTeacher.id}
              >
                {deletingId === pendingDeleteTeacher.id
                  ? "Menghapus..."
                  : "Hapus permanen"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-300">
            School management
          </p>
          <h1 className="mt-3 text-3xl font-bold" id="teachers-title">
            Guru
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            className="rounded-lg border border-slate-600 px-4 py-3 text-sm font-bold text-slate-200"
            type="button"
            onClick={downloadTemplate}
          >
            Download template
          </button>
          <label className="cursor-pointer rounded-lg border border-amber-300 px-4 py-3 text-sm font-bold text-amber-200">
            Pilih Excel
            <input
              className="hidden"
              type="file"
              accept=".xlsx,.xls"
              onChange={previewFile}
              disabled={importing}
            />
          </label>
          <Link
            className="rounded-lg bg-amber-300 px-4 py-3 text-sm font-bold text-slate-950"
            to="/admin/teachers/new"
          >
            Tambah guru
          </Link>
        </div>
      </div>
      {error ? <p className="text-sm text-rose-300">{error}</p> : null}
      {success ? <p className="text-sm text-emerald-300">{success}</p> : null}
      {importCredentials.length ? (
        <div className="space-y-4 rounded-2xl border border-emerald-400/40 bg-emerald-950/20 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-emerald-200">
                Password sementara
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Simpan dan bagikan dengan aman. Setiap guru wajib mengganti
                password sebelum menggunakan aplikasi. Daftar ini hanya
                tersedia sampai halaman ditutup atau disembunyikan.
              </p>
            </div>
            <button
              className="rounded-lg border border-slate-600 px-3 py-2 text-sm"
              type="button"
              onClick={() => setImportCredentials([])}
            >
              Sembunyikan
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 text-slate-400">
                <tr>
                  <th className="px-3 py-2">Nama</th>
                  <th className="px-3 py-2">Email</th>
                  <th className="px-3 py-2">Password sementara</th>
                </tr>
              </thead>
              <tbody>
                {importCredentials.map((credential) => (
                  <tr className="border-b border-slate-900" key={credential.email}>
                    <td className="px-3 py-2">{credential.fullName}</td>
                    <td className="px-3 py-2">{credential.email}</td>
                    <td className="px-3 py-2 font-mono">
                      {credential.password}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
      {preview ? (
        <div className="space-y-4 rounded-2xl border border-amber-300/40 bg-slate-950/50 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Preview import</h2>
              <p className="mt-1 text-sm text-slate-400">
                {selectedFile?.name}
              </p>
            </div>
            <div className="flex gap-3">
              <button
                className="rounded-lg border border-slate-600 px-4 py-2 text-sm"
                type="button"
                onClick={() => {
                  setPreview(null);
                  setSelectedFile(null);
                }}
              >
                Batal
              </button>
              <button
                className="rounded-lg bg-amber-300 px-4 py-2 text-sm font-bold text-slate-950 disabled:opacity-50"
                type="button"
                onClick={confirmImport}
                disabled={!preview.valid || importing}
              >
                {importing ? "Mengimport..." : "Konfirmasi import"}
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-800 text-slate-400">
                <tr>
                  <th className="px-3 py-2">Baris</th>
                  <th className="px-3 py-2">Nama Lengkap</th>
                  <th className="px-3 py-2">NIP</th>
                  <th className="px-3 py-2">Email otomatis</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {preview.rows.map((row) => (
                  <tr className="border-b border-slate-800/70" key={row.row}>
                    <td className="px-3 py-2">{row.row}</td>
                    <td className="px-3 py-2">{row.fullName}</td>
                    <td className="px-3 py-2">{row.nip}</td>
                    <td className="px-3 py-2 text-slate-400">{row.email}</td>
                    <td className="px-3 py-2 text-emerald-300">Valid</td>
                  </tr>
                ))}
                {preview.errors.map((item) => (
                  <tr
                    className="border-b border-slate-800/70"
                    key={`error-${item.row}`}
                  >
                    <td className="px-3 py-2">{item.row}</td>
                    <td className="px-3 py-2" colSpan="3">
                      -
                    </td>
                    <td className="px-3 py-2 text-rose-300">{item.message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!preview.valid ? (
            <p className="text-sm text-rose-300">
              Perbaiki baris bermasalah sebelum melakukan import.
            </p>
          ) : null}
        </div>
      ) : null}
      <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/50">
        <table className="w-full min-w-[500px] text-left text-sm">
          <thead className="border-b border-slate-800 text-slate-400">
            <tr>
              <th className="px-5 py-4">Nama</th>
              <th className="px-5 py-4">NIP</th>
              <th className="px-5 py-4">Email</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Detail</th>
              <th className="px-5 py-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((teacher) => (
              <tr className="border-b border-slate-800/70" key={teacher.id}>
                <td className="px-5 py-4 font-semibold">{teacher.fullName}</td>
                <td className="px-5 py-4 text-slate-400">{teacher.nip}</td>
                <td className="px-5 py-4 text-slate-400">{teacher.email}</td>
                <td className="px-5 py-4">{teacher.status ?? "ACTIVE"}</td>
                <td className="px-5 py-4">
                  <Link
                    className="text-amber-300 hover:text-amber-200"
                    to={`/admin/teachers/${teacher.id}`}
                  >
                    Buka
                  </Link>
                </td>
                <td className="px-5 py-4">
                  <button
                    className="rounded-lg border border-rose-300 px-3 py-2 text-sm text-rose-300 disabled:cursor-not-allowed disabled:opacity-50"
                    type="button"
                    onClick={() => removeTeacher(teacher.id)}
                    disabled={deletingId === teacher.id}
                  >
                    {deletingId === teacher.id ? "Menghapus..." : "Hapus"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!teachers.length && !error ? (
          <p className="p-5 text-sm text-slate-400">Belum ada guru.</p>
        ) : null}
      </div>
    </section>
  );
}
