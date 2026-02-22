import { Search } from 'lucide-react';

type MyComponentProps = {
  className?: string;
};

export function SearchBar({ className }: MyComponentProps) {
  return (
    <div
      className={`${className} w-full mt-1 lg:mt-5 text-primary bg-white flex items-center justify-between lg:px-8 lg:py-5 rounded lg:rounded-3xl shadow-[0px_5px_20px_rgba(0,0,0,0.1)]`}
    >
      <input
        className="w-full focus:outline-none text-sm lg:text-lg px-8"
        placeholder="Cari Destinasi Wisata di Sekitarmu.."
      />
      <div className="bg-primary text-white p-4 rounded">
        <Search size={18} />
      </div>
    </div>
  );
}
