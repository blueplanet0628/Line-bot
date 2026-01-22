// components/ToggleSwitch.tsx

import React from 'react';

interface ToggleSwitchProps {
  checked: boolean; // Indicates whether the toggle is on or off
  onChange: (checked: boolean) => void; // Function called when the toggle value changes
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ checked, onChange }) => {
  return (
    <label className="inline-flex items-center cursor-pointer">
      {/* Hidden Checkbox */}
      <input
        type="checkbox"
        className="sr-only peer"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)} // Notify parent of the new state
      />
      {/* Slider */}
      <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#3EE779]"></div>
    </label>
  );
};

export default ToggleSwitch;
