import React, { useState } from 'react';
import Select, { StylesConfig, SingleValue } from 'react-select';
import { MessagesSquare, Globe } from '../../utils/icons';

interface HorizontalNavProps {
  onOpenSmsConfirmModal: () => void;
}

interface LanguageOption {
  value: string;
  label: string;
  icon?: JSX.Element;
}

const languageOptions: LanguageOption[] = [
  { value: 'fr', label: 'Français' },
  { value: 'en', label: 'Anglais' },
  { value: 'ln', label: 'Lingála' },
  { value: 'sw', label: 'Kiswahili' },
];

const customSelectStyles: StylesConfig<LanguageOption, false> = {
  control: (provided, state) => ({
    ...provided,
    backgroundColor: 'transparent',
    borderColor: state.isFocused ? '#6063FC' : 'transparent',
    boxShadow: state.isFocused ? '0 0 0 1px #6063FC' : 'none',
    borderRadius: '0.375rem',
    minHeight: '40px',
    paddingLeft: '0.2rem',
    cursor: 'pointer',
    '&:hover': {
      borderColor: state.isFocused ? '#6063FC' : '#A0AEC0',
    },
  }),
  singleValue: (provided) => ({
    ...provided,
    color: '#4A5568',
  }),
  input: (provided) => ({
    ...provided,
    color: '#4A5568',
  }),
  menu: (provided) => ({
    ...provided,
    backgroundColor: '#fff',
    borderRadius: '0.375rem',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
    marginTop: '4px',
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isSelected ? '#6063FC' : state.isFocused ? '#E9D8FD' : '#fff',
    color: state.isSelected ? 'white' : '#4A5568',
    padding: '8px 12px',
    cursor: 'pointer',
    '&:active': {
      backgroundColor: '#504ED8',
    },
    display: 'flex',
    alignItems: 'center',
  }),
  dropdownIndicator: (provided) => ({
    ...provided,
    color: '#A0AEC0',
    padding: '8px',
    '&:hover': {
      color: '#4A5568',
    },
  }),
  indicatorSeparator: () => ({
    display: 'none',
  }),
};


const UserVerticalNav: React.FC<HorizontalNavProps> = ({ onOpenSmsConfirmModal }) => {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageOption>(languageOptions[0]);

  const handleLanguageChange = (selectedOption: SingleValue<LanguageOption>) => {
    if (selectedOption) {
      setSelectedLanguage(selectedOption);
      console.log('Langue changée en :', selectedOption.value);
    }
  };

  const handleQuickReportClick = () => {
    onOpenSmsConfirmModal();
  };

  return (
    <nav className="fixed top-0 right-0 left-0 md:left-[480px] h-20 bg-[#fff] dark:bg-brand-dark z-40 px-4 sm:px-6 py-4 flex items-center justify-end md:justify-between shadow-sm">
      <div className="hidden md:block">
      </div>

      <div className="flex items-center space-x-3 sm:space-x-4">
        <div className="w-40 sm:w-48">
          <Select
            instanceId="language-select"
            options={languageOptions}
            value={selectedLanguage}
            onChange={handleLanguageChange}
            styles={customSelectStyles}
            isSearchable={false}
            components={{
              Control: (props) => (
                <div
                  {...props.innerProps}
                  ref={props.innerRef}
                  className="flex items-center"
                  style={props.getStyles('control', props) as React.CSSProperties}
                >
                  <Globe size={18} className="text-gray-600 dark:text-gray-400 mr-2" />
                  {props.children}
                </div>
              ),
              Option: (props) => (
                <div
                  {...props.innerProps}
                  ref={props.innerRef}
                  className="flex items-center"
                  style={props.getStyles('option', props) as React.CSSProperties}
                >
                  {props.data.icon && <span className="mr-2">{props.data.icon}</span>}
                  {props.children}
                </div>
              )
            }}
          />
        </div>

        <button
          onClick={handleQuickReportClick}
          className="text-white font-semibold py-2.5 px-4 sm:px-5 rounded-md hover:bg-[#5553e8] bg-[#6063FC] transition-colors flex items-center space-x-2 shadow-md"
          style={{ minHeight: '40px' }}
        >
          <span>Rapport Rapide</span>
          <MessagesSquare size={22} />
        </button>
      </div>
    </nav>
  );
};

export default UserVerticalNav;