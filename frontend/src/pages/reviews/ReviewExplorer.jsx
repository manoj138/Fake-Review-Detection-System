import React, { useState, useEffect } from 'react';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { SearchInput } from '../../components/ui/SearchInput';
import { Select } from '../../components/forms';
import { DataTable } from '../../components/ui/DataTable';
import { ReviewDetailsModal } from '../../components/reviews/ReviewDetailsModal';
import { ReviewTableRow } from '../../components/reviews/ReviewTableRow';
import { Pagination } from '../../components/ui/Pagination';
import { MOCK_REVIEWS } from '../../data/reviewsData';
import { useFilters } from '../../hooks/useFilters';
import { usePagination } from '../../hooks/usePagination';
import { useLocation } from 'react-router-dom';
import { RotateCcw, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import { useToast } from '../../hooks/useToast';
import { cn } from '../../utils/cn';

const COLUMNS = [
  { key: 'snippet', header: 'Review Content' },
  { key: 'product', header: 'Product' },
  { key: 'rating', header: 'Rating' },
  { key: 'sentiment', header: 'Sentiment' },
  { key: 'fakeProbability', header: 'Fake Prob.' },
  { key: 'riskLevel', header: 'Risk' },
  { key: 'status', header: 'Status' },
  { key: 'date', header: 'Date' },
  { key: 'action', header: 'Action', align: 'right' },
];

export function ReviewExplorer() {
  const [reviews, setReviews] = useState(MOCK_REVIEWS);
  const [selectedReview, setSelectedReview] = useState(null);
  const location = useLocation();
  const { showToast } = useToast();

  const { filters, filteredData, updateFilter, resetFilters, isFiltered } =
    useFilters(reviews);

  const {
    currentPage,
    totalPages,
    rowsPerPage,
    paginatedData,
    totalItems,
    goToPage,
    changeRowsPerPage,
  } = usePagination(filteredData, 8);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const query = params.get('q');
    if (query) {
      updateFilter('search', query);
    }
  }, [location.search]);

  const handleUpdateStatus = (reviewId, newStatus) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId
          ? {
              ...r,
              status: newStatus,
              riskLevel: newStatus === 'Genuine' ? 'Low' : 'Critical',
              fakeProbability: newStatus === 'Genuine' ? 8 : 94,
            }
          : r
      )
    );
  };

  const totalCount = reviews.length;
  const genuineCount = reviews.filter((r) => r.status === 'Genuine').length;
  const suspiciousCount = reviews.filter((r) => r.status === 'Suspicious').length;
  const uncertainCount = reviews.filter((r) => r.status === 'Uncertain').length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Review Explorer"
        subtitle="Explore, filter and monitor customer reviews across products with multidimensional heuristic filters."
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4">
        <Card
          hover
          onClick={() => updateFilter('status', 'All')}
          className={cn(
            'p-4 cursor-pointer',
            filters.status === 'All' && 'border-brand-primary ring-1 ring-brand-primary'
          )}
        >
          <span className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider">
            All Reviews
          </span>
          <h3 className="text-xl font-bold font-display tabular-nums text-brand-dark mt-1">
            {totalCount}
          </h3>
          <span className="text-[11px] text-brand-subtle mt-1 block">Full repository</span>
        </Card>

        <Card
          hover
          onClick={() => updateFilter('status', 'Genuine')}
          className={cn(
            'p-4 cursor-pointer',
            filters.status === 'Genuine' && 'border-brand-success ring-1 ring-brand-success'
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider">
              Genuine
            </span>
            <CheckCircle2 className="w-4 h-4 text-brand-success" />
          </div>
          <h3 className="text-xl font-bold font-display tabular-nums text-brand-dark mt-1">
            {genuineCount}
          </h3>
          <span className="text-[11px] text-brand-success mt-1 block">Verified authentic</span>
        </Card>

        <Card
          hover
          onClick={() => updateFilter('status', 'Suspicious')}
          className={cn(
            'p-4 cursor-pointer',
            filters.status === 'Suspicious' && 'border-brand-danger ring-1 ring-brand-danger'
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-red-700 uppercase tracking-wider">
              Suspicious
            </span>
            <AlertTriangle className="w-4 h-4 text-brand-danger" />
          </div>
          <h3 className="text-xl font-bold font-display tabular-nums text-brand-dark mt-1">
            {suspiciousCount}
          </h3>
          <span className="text-[11px] text-brand-danger mt-1 block">Flagged for risk</span>
        </Card>

        <Card
          hover
          onClick={() => updateFilter('status', 'Uncertain')}
          className={cn(
            'p-4 cursor-pointer',
            filters.status === 'Uncertain' && 'border-brand-warning ring-1 ring-brand-warning'
          )}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-amber-800 uppercase tracking-wider">
              Pending Review
            </span>
            <Clock className="w-4 h-4 text-brand-warning" />
          </div>
          <h3 className="text-xl font-bold font-display tabular-nums text-brand-dark mt-1">
            {uncertainCount}
          </h3>
          <span className="text-[11px] text-brand-warning mt-1 block">Borderline score</span>
        </Card>
      </div>

      {/* Filter Toolbar */}
      <Card className="p-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
          <div className="flex-1 min-w-[220px]">
            <SearchInput
              size="sm"
              placeholder="Filter by keyword, product name, or reviewer..."
              value={filters.search}
              onChange={(val) => updateFilter('search', val)}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <Select
              aria-label="Filter by status"
              size="sm"
              value={filters.status}
              onChange={(val) => updateFilter('status', val)}
              options={[
                { value: 'All', label: 'Status: All' },
                { value: 'Genuine', label: 'Genuine Only' },
                { value: 'Suspicious', label: 'Suspicious Only' },
                { value: 'Uncertain', label: 'Pending Review' },
              ]}
            />

            <Select
              aria-label="Filter by risk level"
              size="sm"
              value={filters.riskLevel}
              onChange={(val) => updateFilter('riskLevel', val)}
              options={[
                { value: 'All', label: 'Risk: All' },
                { value: 'Low', label: 'Low Risk' },
                { value: 'Medium', label: 'Medium Risk' },
                { value: 'High', label: 'High Risk' },
                { value: 'Critical', label: 'Critical Risk' },
              ]}
            />

            <Select
              aria-label="Filter by sentiment"
              size="sm"
              value={filters.sentiment}
              onChange={(val) => updateFilter('sentiment', val)}
              options={[
                { value: 'All', label: 'Sentiment: All' },
                { value: 'Positive', label: 'Positive' },
                { value: 'Neutral', label: 'Neutral' },
                { value: 'Negative', label: 'Negative' },
              ]}
            />

            <Select
              aria-label="Filter by star rating"
              size="sm"
              value={filters.rating}
              onChange={(val) => updateFilter('rating', val)}
              options={[
                { value: 'All', label: 'Rating: All' },
                { value: '5', label: '5 Stars' },
                { value: '4', label: '4 Stars' },
                { value: '3', label: '3 Stars' },
                { value: '2', label: '2 Stars' },
                { value: '1', label: '1 Star' },
              ]}
            />
          </div>

          {isFiltered && (
            <Button
              variant="ghost"
              size="sm"
              icon={RotateCcw}
              onClick={() => {
                resetFilters();
                showToast('Filters reset.', 'info', 2000);
              }}
            >
              Reset
            </Button>
          )}
        </div>
      </Card>

      {/* Main DataTable */}
      <DataTable
        columns={COLUMNS}
        data={paginatedData}
        minWidth="min-w-[720px]"
        emptyTitle="No reviews match your filters"
        emptyDescription="Try broadening your search term or resetting the risk and status dropdowns."
        emptyActionLabel="Clear All Filters"
        onEmptyAction={resetFilters}
        renderRow={(review) => (
          <ReviewTableRow
            key={review.id}
            review={review}
            onInspect={setSelectedReview}
          />
        )}
        footer={
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            rowsPerPage={rowsPerPage}
            totalItems={totalItems}
            onPageChange={goToPage}
            onRowsPerPageChange={changeRowsPerPage}
          />
        }
      />

      <ReviewDetailsModal
        review={selectedReview}
        isOpen={!!selectedReview}
        onClose={() => setSelectedReview(null)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
export default ReviewExplorer;
