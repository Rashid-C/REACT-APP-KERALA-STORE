import { Minus, Plus } from 'lucide-react';

export default function NumberInput({ value, onChange, step = 1, min = 0, label, placeholder, suffix }) {
    const handleIncrement = () => {
        const numericValue = parseFloat(value) || 0;
        const newValue = (numericValue + step).toFixed(step < 1 ? 2 : 0);
        onChange(parseFloat(newValue));
    };

    const handleDecrement = () => {
        const numericValue = parseFloat(value) || 0;
        const newValue = (numericValue - step).toFixed(step < 1 ? 2 : 0);
        if (parseFloat(newValue) >= min) {
            onChange(parseFloat(newValue));
        }
    };

    const handleChange = (e) => {
        const val = e.target.value;
        if (val === '') {
            onChange('');
            return;
        }
        const numericValue = parseFloat(val);
        if (!isNaN(numericValue)) {
            onChange(numericValue);
        }
    };

    return (
        <div>
            {label && <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>}
            <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-amber-500 focus-within:border-amber-500">
                <button
                    type="button"
                    onClick={handleDecrement}
                    className="p-3 bg-gray-50 hover:bg-gray-100 border-r border-gray-300 text-gray-600 active:bg-gray-200 transition-colors"
                >
                    <Minus size={16} />
                </button>
                <div className="flex-1 flex items-center relative">
                    <input
                        type="number"
                        step={step}
                        min={min}
                        value={value}
                        onChange={handleChange}
                        placeholder={placeholder}
                        className="w-full p-2 text-center outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    {suffix && <span className="absolute right-3 text-gray-400 text-sm pointer-events-none">{suffix}</span>}
                </div>
                <button
                    type="button"
                    onClick={handleIncrement}
                    className="p-3 bg-gray-50 hover:bg-gray-100 border-l border-gray-300 text-gray-600 active:bg-gray-200 transition-colors"
                >
                    <Plus size={16} />
                </button>
            </div>
        </div>
    );
}
