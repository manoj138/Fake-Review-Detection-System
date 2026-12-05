import React, { useState } from 'react';
import { Download, ChevronDown, FileSpreadsheet, FileCode, FileText } from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import { Dropdown, DropdownItem } from './Dropdown';
import { Button } from './Button';

const DEFAULT_FORMATS = [
  { id: 'csv', label: 'CSV Spreadsheet (.csv)', icon: FileSpreadsheet, desc: 'Compatible with Excel & Sheets' },
  { id: 'json', label: 'JSON Dataset (.json)', icon: FileCode, desc: 'Raw heuristic telemetry records' },
  { id: 'pdf', label: 'Executive PDF (.pdf)', icon: FileText, desc: 'Consolidated audit report' },
];

export function ExportButton({
  label = 'Export',
  formats = DEFAULT_FORMATS,
  onExport,
  size = 'sm',
  variant = 'secondary',
  className = '',
}) {
  const [isExporting, setIsExporting] = useState(false);
  const { showToast } = useToast();

  const handleSelectFormat = (formatId, close) => {
    close();
    setIsExporting(true);

    setTimeout(() => {
      setIsExporting(false);
      if (onExport) {
        onExport(formatId);
      } else {
        showToast(`Dispatched ${formatId.toUpperCase()} package download.`, 'success', 2500);
      }
    }, 350);
  };

  return (
    <Dropdown
      align="right"
      width="w-64"
      className={className}
      menuClassName="p-1.5"
      trigger={
        <Button
          variant={variant}
          size={size}
          loading={isExporting}
          icon={Download}
        >
          <span className="inline-flex items-center gap-1">
            <span>{isExporting ? 'Generating...' : label}</span>
            <ChevronDown className="w-3.5 h-3.5 opacity-70" />
          </span>
        </Button>
      }
    >
      {({ close }) => (
        <>
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-brand-subtle border-b border-brand-border mb-1">
            Choose Export Format
          </div>
          <div className="space-y-0.5">
            {formats.map((fmt) => (
              <DropdownItem
                key={fmt.id}
                icon={fmt.icon || FileText}
                description={fmt.desc}
                onClick={() => handleSelectFormat(fmt.id, close)}
              >
                {fmt.label}
              </DropdownItem>
            ))}
          </div>
        </>
      )}
    </Dropdown>
  );
}

export default ExportButton;
