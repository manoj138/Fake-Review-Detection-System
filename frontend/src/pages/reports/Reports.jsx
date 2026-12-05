import React, { useState, useMemo } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { ExportButton } from '../../components/ui/ExportButton';
import { SearchInput } from '../../components/ui/SearchInput';
import { DataTable } from '../../components/ui/DataTable';
import { Select } from '../../components/forms';
import { ReportTableRow } from '../../components/reports/ReportTableRow';
import { ReportDetailsModal } from '../../components/reports/ReportDetailsModal';
import { MOCK_REPORTS } from '../../data/reportsData';
import { useToast } from '../../hooks/useToast';
import { Clock, CheckCircle2, AlertTriangle } from 'lucide-react';
import { cn } from '../../utils/cn';

const REPORT_COLUMNS = [
  { key: 'id', header: 'Report ID' },
  { key: 'snippet', header: 'Review Snippet' },
  { key: 'product', header: 'Target Product' },
  { key: 'reason', header: 'Report Reason' },
  { key: 'date', header: 'Date' },
  { key: 'status', header: 'Status' },
  { key: 'action', header: 'Action', align: 'right' },
];

export function Reports() {
  const [reports, setReports] = useState(MOCK_REPORTS);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);
  const { showToast } = useToast();

  const filteredReports = useMemo(() => {
    return reports.filter((rep) => {
      if (statusFilter !== 'All' && rep.status !== statusFilter) {
        return false;
      }
      if (search.trim()) {
        const query = search.toLowerCase();
        const matchesId = rep.id.toLowerCase().includes(query);
        const matchesProduct = rep.product.toLowerCase().includes(query);
        const matchesReason = rep.reason.toLowerCase().includes(query);
        const matchesSnippet = rep.snippet.toLowerCase().includes(query);
        if (!matchesId && !matchesProduct && !matchesReason && !matchesSnippet) {
          return false;
        }
      }
      return true;
    });
  }, [reports, statusFilter, search]);

  const totalReports = reports.length;
  const pendingCount = reports.filter((r) => r.status === 'Pending').length;
  const reviewedCount = reports.filter((r) => r.status === 'Reviewed').length;
  const resolvedCount = reports.filter((r) => r.status === 'Resolved').length;

  const handleUpdateReportStatus = (reportId, newStatus) => {
    setReports((prev) =>
      prev.map((r) => (r.id === reportId ? { ...r, status: newStatus } : r))
    );
    showToast(`Report ${reportId} marked as ${newStatus}.`, 'success');
    setSelectedReport(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Moderation & Flagged Reports"
        subtitle="Manage user complaints, automated bot flags, and merchant dispute resolution workflows."
        actions={
          <ExportButton
            label="Export Log"
            onExport={(fmt) =>
              showToast(`Exported flagged dispute reports as ${fmt.toUpperCase()}.`, 'success')
            }
          />
        }
      />

      {/* Summary Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
        <Card
          hover
          onClick={() => setStatusFilter('All')}
          className={cn(
            'p-4 cursor-pointer',
            statusFilter === 'All' && 'border-brand-primary ring-1 ring-brand-primary'
          )}
        >
          <span className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider">
            Total Reports
          </span>
          <h3 className="text-xl font-bold font-display tabular-nums text-brand-dark mt-1">
            {totalReports}
          </h3>
          <span className="text-[11px] text-brand-subtle mt-1 block">All recorded issues</span>
        </Card>

        <Card
          hover
          onClick={() => setStatusFilter('Pending')}
          className={cn(
            'p-4 cursor-pointer',
            statusFilter === 'Pending' && 'border-brand-danger ring-1 ring-brand-danger'
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-red-700 uppercase tracking-wider">
              Pending
            </span>
            <AlertTriangle className="w-4 h-4 text-brand-danger" />
          </div>
          <h3 className="text-xl font-bold font-display tabular-nums text-brand-dark mt-1">
            {pendingCount}
          </h3>
          <span className="text-[11px] text-brand-danger mt-1 block">Awaiting action</span>
        </Card>

        <Card
          hover
          onClick={() => setStatusFilter('Reviewed')}
          className={cn(
            'p-4 cursor-pointer',
            statusFilter === 'Reviewed' && 'border-brand-warning ring-1 ring-brand-warning'
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-amber-800 uppercase tracking-wider">
              Reviewed
            </span>
            <Clock className="w-4 h-4 text-brand-warning" />
          </div>
          <h3 className="text-xl font-bold font-display tabular-nums text-brand-dark mt-1">
            {reviewedCount}
          </h3>
          <span className="text-[11px] text-brand-warning mt-1 block">Under investigation</span>
        </Card>

        <Card
          hover
          onClick={() => setStatusFilter('Resolved')}
          className={cn(
            'p-4 cursor-pointer',
            statusFilter === 'Resolved' && 'border-brand-success ring-1 ring-brand-success'
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">
              Resolved
            </span>
            <CheckCircle2 className="w-4 h-4 text-brand-success" />
          </div>
          <h3 className="text-xl font-bold font-display tabular-nums text-brand-dark mt-1">
            {resolvedCount}
          </h3>
          <span className="text-[11px] text-brand-success mt-1 block">Action completed</span>
        </Card>
      </div>

      {/* Filter and Search Bar */}
      <Card className="p-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="w-full sm:w-80">
            <SearchInput
              size="sm"
              placeholder="Search reports by ID, product, or reason..."
              value={search}
              onChange={setSearch}
            />
          </div>

          <div className="w-full sm:w-48">
            <Select
              aria-label="Filter reports by status"
              size="sm"
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { value: 'All', label: 'All Statuses' },
                { value: 'Pending', label: 'Pending' },
                { value: 'Reviewed', label: 'Reviewed' },
                { value: 'Resolved', label: 'Resolved' },
              ]}
            />
          </div>
        </div>
      </Card>

      {/* Reports DataTable */}
      <DataTable
        columns={REPORT_COLUMNS}
        data={filteredReports}
        minWidth="min-w-[700px]"
        emptyTitle="No matching reports"
        emptyDescription="Adjust your search query or status filter to view flagged cases."
        emptyActionLabel="Reset Filters"
        onEmptyAction={() => {
          setSearch('');
          setStatusFilter('All');
        }}
        renderRow={(report) => (
          <ReportTableRow
            key={report.id}
            report={report}
            onReview={setSelectedReport}
          />
        )}
      />

      <ReportDetailsModal
        report={selectedReport}
        isOpen={!!selectedReport}
        onClose={() => setSelectedReport(null)}
        onUpdateStatus={handleUpdateReportStatus}
      />
    </div>
  );
}
export default Reports;
