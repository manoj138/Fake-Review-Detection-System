import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { RatingStars } from '../reviews/RatingStars';
import { SamplePresetPicker } from './SamplePresetPicker';
import { Textarea, TextInput } from '../forms';
import { Sparkles, RotateCcw, Package, AtSign } from 'lucide-react';
import { cn } from '../../utils/cn';

export function ReviewInputForm({
  text = '',
  setText,
  rating = 5,
  setRating,
  product = '',
  setProduct,
  reviewer = '',
  setReviewer,
  onRunAnalysis,
  onClear,
  isAnalyzing = false,
  samples = [],
  onSelectSample,
  className = '',
}) {
  return (
    <Card className={cn('p-4 sm:p-6', className)}>
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-brand-border mb-4">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold font-display text-brand-dark">Review Input</span>
          <span className="text-xs text-brand-muted">• Single Entry Evaluation</span>
        </div>
        <span className="text-xs text-brand-subtle font-mono tabular-nums">
          {text.length} characters
        </span>
      </div>

      {/* Preset Samples Selector */}
      {samples.length > 0 && (
        <div className="mb-4">
          <SamplePresetPicker samples={samples} onSelectSample={onSelectSample} />
        </div>
      )}

      {/* Review Textarea */}
      <div className="mb-4">
        <Textarea
          id="analyzer-review-text"
          label="Review Text"
          required
          rows={5}
          value={text}
          onChange={(e) => setText && setText(e.target.value)}
          placeholder="Paste a customer review to evaluate its authenticity..."
          helperText="Paste raw customer text including punctuation to evaluate syntactical fraud signals."
        />
      </div>

      {/* Assigned Rating & Metadata Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5 pt-4 border-t border-brand-border">
        <div className="space-y-1.5">
          <span className="block text-xs font-semibold text-brand-dark">
            Assigned Rating
          </span>
          <div className="h-9 px-3 rounded-lg border border-brand-border bg-brand-bg/60 flex items-center gap-2">
            <RatingStars
              rating={rating}
              size="md"
              interactive
              onChange={setRating}
            />
            <span className="text-xs font-semibold font-mono tabular-nums text-brand-dark">
              {rating}.0
            </span>
          </div>
        </div>

        <TextInput
          id="analyzer-product"
          label="Product Name"
          size="sm"
          leftIcon={Package}
          value={product}
          onChange={(e) => setProduct && setProduct(e.target.value)}
          placeholder="e.g. Wireless Headphones"
        />

        <TextInput
          id="analyzer-reviewer"
          label="Reviewer Handle"
          optional
          size="sm"
          leftIcon={AtSign}
          value={reviewer}
          onChange={(e) => setReviewer && setReviewer(e.target.value)}
          placeholder="e.g. Alex T."
        />
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between pt-4 border-t border-brand-border">
        <Button
          variant="ghost"
          size="sm"
          icon={RotateCcw}
          onClick={onClear}
          disabled={isAnalyzing}
        >
          Clear
        </Button>

        <Button
          variant="ai"
          size="md"
          icon={Sparkles}
          loading={isAnalyzing}
          onClick={onRunAnalysis}
        >
          Analyze Review
        </Button>
      </div>
    </Card>
  );
}

export default ReviewInputForm;
