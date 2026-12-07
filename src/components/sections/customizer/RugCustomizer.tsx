import React, { useState } from "react";
import { useCart } from "@/utils/useCart";
import { Upload, Check, Sparkles, ShieldCheck, ArrowRight, Ruler } from "lucide-react";

export default function RugCustomizer() {
  const { addToCart } = useCart();

  const [customWidth, setCustomWidth] = useState("");
  const [customHeight, setCustomHeight] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [addedNotice, setAddedNotice] = useState(false);

  const getFormattedSize = () => {
    const w = customWidth.trim();
    const h = customHeight.trim();
    if (!w && !h) return "Custom Size: ft × ft";
    if (!w) return `Custom Size: ft × ${h} ft`;
    if (!h) return `Custom Size: ${w} ft × ft`;
    return `Custom Size: ${w} ft × ${h} ft`;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      setUploadedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleAddToCart = (e: React.FormEvent) => {
    e.preventDefault();
    addToCart({
      category: "Custom Tufted Rugs",
      size: getFormattedSize(),
      imageName: uploadedFile ? uploadedFile.name : "Customer Reference Upload",
      imagePreview: previewUrl ?? undefined,
      notes,
      quantity: 1,
      price: "Price: Pending Quote",
    });

    setAddedNotice(true);
    setTimeout(() => setAddedNotice(false), 2500);
  };

  return (
    <section id="customizer" className="py-20 bg-transparent relative overflow-hidden border-t border-border">
      <div className="w-[var(--container)] mx-auto px-4">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Rug Studio</span>
          </div>
          <h2 className="font-heading text-[length:var(--text-h1)] uppercase leading-tight">
            Design & Upload Your Custom Rug
          </h2>
          <p className="mt-4 text-muted-foreground text-[length:var(--text-body-lg)] leading-relaxed">
            Enter your custom length and width dimensions and upload your design, logo, or artwork reference.
          </p>
        </div>

        <form onSubmit={handleAddToCart} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Controls */}
          <div className="lg:col-span-7 space-y-8">
            {/* Custom Rug Dimensions */}
            <div className="kit-card p-6 space-y-4 border border-border bg-card rounded-2xl">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-heading text-lg uppercase flex items-center gap-2">
                  <Ruler className="w-5 h-5 text-accent" />
                  <span>Custom Rug Dimensions</span>
                </h3>
                <span className="text-xs font-mono text-accent font-semibold px-2.5 py-1 rounded-full bg-accent/10 border border-accent/20">
                  Any Size in Feet
                </span>
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed">
                Select a standard preset size or enter your desired width and length measurements below to order a custom-sized rug tailored to your exact space.
              </p>

              {/* Standard Preset Sizes */}
              <div className="space-y-2 pt-1">
                <label className="block text-xs font-mono uppercase text-foreground font-semibold">
                  Preset Size Options
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { label: "3ft × 3ft", w: "3", h: "3" },
                    { label: "4ft × 4ft", w: "4", h: "4" },
                    { label: "5ft × 5ft", w: "5", h: "5" },
                    { label: "6ft × 6ft", w: "6", h: "6" },
                  ].map((preset) => {
                    const isSelected = customWidth === preset.w && customHeight === preset.h;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setCustomWidth(preset.w);
                          setCustomHeight(preset.h);
                        }}
                        className={`px-3 py-2.5 rounded-[var(--radius-button)] border font-mono text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                          isSelected
                            ? "border-accent bg-accent/15 text-accent shadow-sm"
                            : "border-border bg-background/60 text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono uppercase text-foreground font-semibold">
                    Width (Feet)
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="e.g. 5"
                      value={customWidth}
                      onChange={(e) => setCustomWidth(e.target.value)}
                      className="w-full px-4 py-3 rounded-[var(--radius-button)] border border-border bg-background text-foreground font-mono text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all pr-12"
                      aria-label="Custom width in feet"
                    />
                    <span className="absolute right-3 font-mono text-xs text-muted-foreground font-bold pointer-events-none bg-muted px-2 py-1 rounded border border-border">
                      ft
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono uppercase text-foreground font-semibold">
                    Length / Height (Feet)
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      inputMode="numeric"
                      placeholder="e.g. 5"
                      value={customHeight}
                      onChange={(e) => setCustomHeight(e.target.value)}
                      className="w-full px-4 py-3 rounded-[var(--radius-button)] border border-border bg-background text-foreground font-mono text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all pr-12"
                      aria-label="Custom length in feet"
                    />
                    <span className="absolute right-3 font-mono text-xs text-muted-foreground font-bold pointer-events-none bg-muted px-2 py-1 rounded border border-border">
                      ft
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl border border-border bg-muted/30 text-xs font-mono">
                <span className="text-muted-foreground uppercase">Formatted Dimension Spec:</span>
                <span className="font-bold text-accent bg-accent/10 px-3 py-1 rounded border border-accent/20">
                  {getFormattedSize()}
                </span>
              </div>
            </div>

            {/* Custom Design Upload */}
            <div className="kit-card p-6 space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <h3 className="font-heading text-lg uppercase">Upload Design or Logo Reference</h3>
                <span className="text-xs font-mono text-muted-foreground">PNG, JPG, SVG, WEBP</span>
              </div>

              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                className="border-2 border-dashed border-border hover:border-accent/70 rounded-2xl p-6 text-center bg-card/40 transition-colors cursor-pointer relative"
              >
                <input
                  type="file"
                  accept="image/*,.pdf,.svg"
                  onChange={handleFileUpload}
                  className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                />

                {previewUrl ? (
                  <div className="space-y-3">
                    <img
                      src={previewUrl}
                      alt="Uploaded artwork preview"
                      className="w-32 h-32 object-cover rounded-xl mx-auto border border-border shadow-md"
                    />
                    <div>
                      <p className="font-mono text-xs font-bold text-foreground truncate max-w-xs mx-auto">
                        {uploadedFile?.name}
                      </p>
                      <p className="text-xs text-accent mt-0.5 font-medium">Click or drag to replace image file</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="w-14 h-14 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center mx-auto">
                      <Upload className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-heading text-base uppercase">Drop your image here, or click to browse</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Upload your logo, character graphic, fan art, or room design sketch.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-mono uppercase mb-1 text-muted-foreground">
                  Custom Instructions / Color & Shape Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Die-cut custom shape around outer edges, high-contrast black borders, heavy non-slip backing..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-accent"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary Card */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="kit-card p-6 space-y-6 border border-border bg-card">
              <div className="border-b border-border pb-4">
                <span className="text-xs font-mono uppercase tracking-widest text-accent">Rug Order Summary</span>
                <h3 className="font-heading text-2xl uppercase mt-1">Custom Tufted Spec</h3>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center py-2 border-b border-border/40">
                  <span className="text-muted-foreground font-mono text-xs uppercase">Selected Size</span>
                  <span className="font-mono text-xs font-bold text-accent bg-accent/10 px-2.5 py-1 rounded">
                    {getFormattedSize()}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-border/40">
                  <span className="text-muted-foreground font-mono text-xs uppercase">Artwork Reference</span>
                  <span className="text-xs font-mono text-foreground font-medium truncate max-w-[180px]">
                    {uploadedFile ? uploadedFile.name : "Default Design Upload"}
                  </span>
                </div>

                <div className="flex justify-between items-center py-2 border-b border-border/40">
                  <span className="text-muted-foreground font-mono text-xs uppercase">Est. Price</span>
                  <span className="font-mono text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded border border-border">
                    Price: Pending Quote
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-muted/60 border border-border text-xs space-y-2">
                <div className="flex items-center gap-1.5 font-semibold text-foreground">
                  <ShieldCheck className="w-4 h-4 text-accent" />
                  <span>Price Setup Guarantee</span>
                </div>
                <p className="text-muted-foreground leading-relaxed text-[11px]">
                  All product prices are left editable so H-Town Rugs can assign final custom pricing after inspecting your artwork complexity and size details.
                </p>
              </div>

              <button
                type="submit"
                className="btn-primary w-full py-3.5 justify-center text-sm uppercase tracking-wider font-semibold flex items-center gap-2"
              >
                {addedNotice ? (
                  <>
                    <Check className="w-5 h-5 text-accent-foreground" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <span>Add Design to Cart</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
