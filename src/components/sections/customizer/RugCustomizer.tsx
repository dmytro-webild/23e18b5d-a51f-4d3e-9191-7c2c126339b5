import React, { useState } from "react";
import { useCart } from "@/utils/useCart";
import { Upload, Check, Sparkles, ShieldCheck, ArrowRight, FileText } from "lucide-react";

export default function RugCustomizer() {
  const { addToCart } = useCart();

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [addedNotice, setAddedNotice] = useState(false);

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
      size: "Custom Request",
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
            Upload your artwork, logo, or reference image to request a handcrafted tufted rug quote.
          </p>
        </div>

        <form onSubmit={handleAddToCart} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Main Upload & Customization Panel */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="kit-card p-6 md:p-8 space-y-6 h-full flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between flex-wrap gap-2 border-b border-border/50 pb-4">
                  <h3 className="font-heading text-lg uppercase flex items-center gap-2">
                    <Upload className="w-4 h-4 text-accent" />
                    Upload Design or Logo Reference
                  </h3>
                  <span className="text-xs font-mono text-muted-foreground">PNG, JPG, SVG, WEBP</span>
                </div>

                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  className="border-2 border-dashed border-border hover:border-accent/70 rounded-2xl p-8 text-center bg-card/40 transition-colors cursor-pointer relative min-h-[220px] flex items-center justify-center"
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
                        className="w-36 h-36 object-cover rounded-xl mx-auto border border-border shadow-md"
                      />
                      <div>
                        <p className="font-mono text-xs font-bold text-foreground truncate max-w-xs mx-auto">
                          {uploadedFile?.name}
                        </p>
                        <p className="text-xs text-accent mt-0.5 font-medium">Click or drag to replace image file</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 text-accent flex items-center justify-center mx-auto">
                        <Upload className="w-7 h-7" />
                      </div>
                      <div>
                        <p className="font-heading text-base uppercase">Drop your image here, or click to browse</p>
                        <p className="text-xs text-muted-foreground mt-1 max-w-sm mx-auto">
                          Upload your logo, character graphic, fan art, room design sketch, or high-res reference.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Custom Instructions */}
              <div className="pt-2">
                <label className="block text-xs font-mono uppercase mb-2 text-muted-foreground flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-accent" />
                  Custom Instructions / Color & Size Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Desired dimensions (e.g. 3x3 ft), die-cut custom shape around outer edges, high-contrast black borders, heavy non-slip backing..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-border bg-card text-xs focus:outline-none focus:ring-2 focus:ring-accent leading-relaxed"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary Card */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="kit-card p-6 md:p-8 space-y-6 border border-border bg-card h-full flex flex-col justify-between">
              <div>
                <div className="border-b border-border pb-4 mb-6">
                  <span className="text-xs font-mono uppercase tracking-widest text-accent">Rug Order Summary</span>
                  <h3 className="font-heading text-2xl uppercase mt-1">Custom Tufted Spec</h3>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between items-center py-2.5 border-b border-border/40">
                    <span className="text-muted-foreground font-mono text-xs uppercase">Artwork Reference</span>
                    <span className="text-xs font-mono text-foreground font-medium truncate max-w-[180px]">
                      {uploadedFile ? uploadedFile.name : "Default Design Upload"}
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2.5 border-b border-border/40">
                    <span className="text-muted-foreground font-mono text-xs uppercase">Custom Spec</span>
                    <span className="font-mono text-xs font-bold text-accent bg-accent/10 px-2.5 py-1 rounded">
                      Bespoke Hand-Tufted
                    </span>
                  </div>

                  <div className="flex justify-between items-center py-2.5 border-b border-border/40">
                    <span className="text-muted-foreground font-mono text-xs uppercase">Est. Price</span>
                    <span className="font-mono text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded border border-border">
                      Price: Pending Quote
                    </span>
                  </div>
                </div>

                <div className="mt-6 p-4 rounded-xl bg-muted/60 border border-border text-xs space-y-2">
                  <div className="flex items-center gap-1.5 font-semibold text-foreground">
                    <ShieldCheck className="w-4 h-4 text-accent" />
                    <span>Price Setup Guarantee</span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-[11px]">
                    All product prices are left editable so H-Town Rugs can assign final custom pricing after inspecting your artwork complexity and size details.
                  </p>
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary w-full py-3.5 justify-center text-sm uppercase tracking-wider font-semibold flex items-center gap-2 mt-6"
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
