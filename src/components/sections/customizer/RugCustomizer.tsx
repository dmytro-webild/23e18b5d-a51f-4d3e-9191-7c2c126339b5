import React, { useState } from "react";
import { useCart } from "@/utils/useCart";
import { Upload, Check, Sparkles, ShieldCheck, ArrowRight, Sliders } from "lucide-react";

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
    if (!w && !h) return "Custom Size (Specify ft × ft)";
    return `Custom Size: ${w || " "} ft × ${h || " "} ft`;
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
            Upload your design, logo, or artwork reference and specify your custom size dimensions.
          </p>
        </div>

        <form onSubmit={handleAddToCart} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Studio Controls */}
          <div className="lg:col-span-7 space-y-6">
            <div className="kit-card p-6 space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2 border-b border-border pb-4">
                <div className="flex items-center gap-2">
                  <Sliders className="w-5 h-5 text-accent" />
                  <h3 className="font-heading text-lg uppercase">Custom Rug Specifications</h3>
                </div>
                <span className="text-xs font-mono text-muted-foreground">Tailored to your dimensions</span>
              </div>

              {/* Custom Dimensions Input Row */}
              <div className="space-y-2">
                <label className="block text-xs font-mono uppercase text-foreground font-bold">
                  Custom Size Dimensions
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono text-muted-foreground mb-1">Width (in Feet)</label>
                    <div className="relative flex items-center">
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="e.g. 5"
                        value={customWidth}
                        onChange={(e) => setCustomWidth(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-card text-xs font-mono focus:outline-none focus:ring-2 focus:ring-accent"
                        aria-label="Custom width in feet"
                      />
                      <span className="absolute right-3 font-mono text-xs text-muted-foreground pointer-events-none">ft</span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono text-muted-foreground mb-1">Length (in Feet)</label>
                    <div className="relative flex items-center">
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="e.g. 6"
                        value={customHeight}
                        onChange={(e) => setCustomHeight(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-card text-xs font-mono focus:outline-none focus:ring-2 focus:ring-accent"
                        aria-label="Custom height in feet"
                      />
                      <span className="absolute right-3 font-mono text-xs text-muted-foreground pointer-events-none">ft</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Custom Design Upload */}
              <div className="space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <label className="block text-xs font-mono uppercase text-foreground font-bold">
                    Upload Design or Logo Reference
                  </label>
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
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-mono uppercase mb-1.5 text-foreground font-bold">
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
                  <span className="text-muted-foreground font-mono text-xs uppercase">Dimensions</span>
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
