interface LoadErrorProps {
  message: string;
  onRetry: () => void;
}

const LoadError = ({ message, onRetry }: LoadErrorProps) => (
  <div role="alert" className="rounded-2xl bg-wash p-6 sm:p-8">
    <h2 className="text-xl">{message}</h2>
    <p className="mt-2 text-muted">Periksa koneksi internetmu, lalu coba lagi. Kalau masih gagal, server artikel mungkin sedang tidak aktif.</p>
    <button type="button" className="btn btn-quiet mt-5" onClick={onRetry}>Coba lagi</button>
  </div>
);

export default LoadError;
