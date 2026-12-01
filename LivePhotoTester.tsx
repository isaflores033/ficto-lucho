import React, { useState } from 'react';
import {
  Camera,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Check,
  Sparkles,
  Layers,
  UserCheck,
  LayoutGrid,
  Upload,
} from 'lucide-react';
import { ALL_FICTO_PHOTOS, DEFAULT_PHOTO_ASSIGNMENTS, PhotoAssignments } from './photoData';

interface LivePhotoTesterProps {
  assignments: PhotoAssignments;
  onChange: (next: PhotoAssignments) => void;
}

type TargetSlot =
  | { type: 'hero'; index: number; label: string }
  | { type: 'module'; index: 0 | 1 | 2; label: string }
  | { type: 'portrait'; label: string };

const TARGET_SLOTS: TargetSlot[] = [
  { type: 'portrait', label: 'Retrato / Autoridad Lucho Vallejo' },
  { type: 'module', index: 0, label: 'Módulo 01 (Sticky): Escoger Local' },
  { type: 'module', index: 1, label: 'Módulo 02 (Sticky): Equipo Diseño' },
  { type: 'module', index: 2, label: 'Módulo 03 (Sticky): Tiempo y Dinero' },
  { type: 'hero', index: 0, label: 'Hero Carrusel • Foto 01' },
  { type: 'hero', index: 1, label: 'Hero Carrusel • Foto 02' },
  { type: 'hero', index: 2, label: 'Hero Carrusel • Foto 03' },
  { type: 'hero', index: 3, label: 'Hero Carrusel • Foto 04' },
  { type: 'hero', index: 4, label: 'Hero Carrusel • Foto 05' },
  { type: 'hero', index: 5, label: 'Hero Carrusel • Foto 06' },
  { type: 'hero', index: 6, label: 'Hero Carrusel • Foto 07' },
  { type: 'hero', index: 7, label: 'Hero Carrusel • Foto 08' },
];

export const LivePhotoTester: React.FC<LivePhotoTesterProps> = ({
  assignments,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSlotIdx, setSelectedSlotIdx] = useState<number>(0);
  const [filterOrientation, setFilterOrientation] = useState<'all' | 'vertical' | 'horizontal'>('all');
  const [customPhotos, setCustomPhotos] = useState<
    { filename: string; src: string; orientation: 'vertical' | 'horizontal' }[]
  >([]);

  const activeSlot = TARGET_SLOTS[selectedSlotIdx];

  const getCurrentPhotoForSlot = (slot: TargetSlot): string => {
    if (slot.type === 'portrait') return assignments.luchoPortrait;
    if (slot.type === 'module') return assignments.modules[slot.index];
    return assignments.heroCarousel[slot.index];
  };

  const assignPhotoToActiveSlot = (src: string) => {
    const slot = TARGET_SLOTS[selectedSlotIdx];
    if (slot.type === 'portrait') {
      onChange({
        ...assignments,
        luchoPortrait: src,
      });
    } else if (slot.type === 'module') {
      const nextModules: [string, string, string] = [...assignments.modules] as [
        string,
        string,
        string,
      ];
      nextModules[slot.index] = src;
      onChange({
        ...assignments,
        modules: nextModules,
      });
    } else {
      const nextHero = [...assignments.heroCarousel];
      nextHero[slot.index] = src;
      onChange({
        ...assignments,
        heroCarousel: nextHero,
      });
    }
  };

  const handleCustomUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const newCustom = {
      filename: file.name,
      src: url,
      orientation: 'vertical' as const,
    };
    setCustomPhotos((prev) => [newCustom, ...prev]);
    assignPhotoToActiveSlot(url);
  };

  const allDisplayPhotos = [
    ...customPhotos.map((c, idx) => ({
      id: `custom-${idx}`,
      filename: `${c.filename}`,
      src: c.src,
      width: 1200,
      height: 1600,
      orientation: c.orientation,
      projectTag: 'Foto subida',
      specLabel: 'Personalizada',
      locationNote: 'Asignada en sesión actual',
    })),
    ...ALL_FICTO_PHOTOS,
  ];

  const filteredPhotos = allDisplayPhotos.filter((p) =>
    filterOrientation === 'all' ? true : p.orientation === filterOrientation
  );

  const currentAssignedSrc = getCurrentPhotoForSlot(activeSlot);

  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-[calc(100vw-2rem)]">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-2.5 rounded-xl bg-white px-3.5 py-2.5 text-xs font-medium text-[#121212] shadow-lg shadow-black/10 border border-black/10 transition-all hover:border-[#E5532D] hover:shadow-xl"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#E5532D]/10 text-[#E5532D] group-hover:bg-[#E5532D] group-hover:text-white transition-colors">
            <Camera className="h-3.5 w-3.5" />
          </span>
          <span className="font-medium text-xs text-[#121212]">
            Probar Fotos ({allDisplayPhotos.length})
          </span>
          <ChevronUp className="h-3.5 w-3.5 text-black/40" />
        </button>
      ) : (
        <div className="w-[360px] sm:w-[420px] rounded-2xl bg-white border border-black/15 shadow-2xl shadow-black/20 overflow-hidden text-[#121212]">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-black/10 px-4 py-3 bg-[#F7F7F4]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#E5532D] text-white">
                <Camera className="h-4 w-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#121212]">
                  Selector en Vivo: Probar Fotos
                </h4>
                <p className="text-[11px] text-black/55">
                  Reasigna las fotos de /imgs en cualquier bloque
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => onChange(DEFAULT_PHOTO_ASSIGNMENTS)}
                title="Restaurar fotos originales"
                className="rounded-lg p-1.5 text-black/50 hover:bg-black/5 hover:text-[#121212] transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 text-black/50 hover:bg-black/5 hover:text-[#121212] transition-colors"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Step 1: Select Slot */}
          <div className="p-3.5 border-b border-black/10 space-y-2.5 bg-white">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-medium text-black/60 flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5 text-[#E5532D]" />
                1. Bloque a cambiar:
              </label>
              <label className="cursor-pointer inline-flex items-center gap-1.5 rounded-lg bg-[#F7F7F4] hover:bg-black/5 border border-black/10 px-2.5 py-1 text-[11px] font-medium text-[#121212] transition-colors">
                <Upload className="h-3 w-3 text-[#E5532D]" />
                <span>Subir foto</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCustomUpload}
                  className="hidden"
                />
              </label>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => setSelectedSlotIdx(0)}
                className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium border transition-all ${
                  activeSlot.type === 'portrait'
                    ? 'bg-[#121212] border-[#121212] text-white'
                    : 'bg-[#F7F7F4] border-black/10 text-black/65 hover:text-[#121212]'
                }`}
              >
                <UserCheck className="h-3 w-3" />
                <span>Lucho</span>
              </button>
              <button
                onClick={() => setSelectedSlotIdx(1)}
                className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium border transition-all ${
                  activeSlot.type === 'module'
                    ? 'bg-[#121212] border-[#121212] text-white'
                    : 'bg-[#F7F7F4] border-black/10 text-black/65 hover:text-[#121212]'
                }`}
              >
                <Sparkles className="h-3 w-3" />
                <span>3 Módulos</span>
              </button>
              <button
                onClick={() => setSelectedSlotIdx(4)}
                className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-medium border transition-all ${
                  activeSlot.type === 'hero'
                    ? 'bg-[#121212] border-[#121212] text-white'
                    : 'bg-[#F7F7F4] border-black/10 text-black/65 hover:text-[#121212]'
                }`}
              >
                <LayoutGrid className="h-3 w-3" />
                <span>Carrusel</span>
              </button>
            </div>

            <select
              value={selectedSlotIdx}
              onChange={(e) => setSelectedSlotIdx(Number(e.target.value))}
              className="w-full rounded-xl bg-[#F7F7F4] border border-black/15 px-3 py-2 text-xs text-[#121212] focus:border-[#E5532D] focus:outline-none"
            >
              {TARGET_SLOTS.map((slot, idx) => (
                <option key={slot.label} value={idx}>
                  {slot.label}
                </option>
              ))}
            </select>
          </div>

          {/* Step 2: Filter & Pick Thumbnail */}
          <div className="p-3.5 space-y-3 bg-white">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-black/60">
                2. Elige fotografía ({filteredPhotos.length}):
              </span>
              <div className="flex items-center gap-1 rounded-lg bg-[#F7F7F4] p-0.5 border border-black/10">
                {(['all', 'vertical', 'horizontal'] as const).map((orient) => (
                  <button
                    key={orient}
                    onClick={() => setFilterOrientation(orient)}
                    className={`rounded-md px-2 py-0.5 text-[10px] font-medium transition-colors ${
                      filterOrientation === orient
                        ? 'bg-[#121212] text-white'
                        : 'text-black/55 hover:text-[#121212]'
                    }`}
                  >
                    {orient === 'all' ? 'Todas' : orient === 'vertical' ? 'Vert (3)' : 'Horiz (12)'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 max-h-[240px] overflow-y-auto pr-1">
              {filteredPhotos.map((photo) => {
                const isSelected = currentAssignedSrc === photo.src;
                return (
                  <button
                    key={photo.id}
                    onClick={() => assignPhotoToActiveSlot(photo.src)}
                    className={`group relative rounded-xl overflow-hidden border text-left transition-all ${
                      isSelected
                        ? 'border-[#E5532D] ring-2 ring-[#E5532D]/30'
                        : 'border-black/10 hover:border-black/30'
                    }`}
                  >
                    <div className="aspect-[4/3] w-full bg-[#EFEFEA] overflow-hidden">
                      <img
                        src={photo.src}
                        alt={photo.filename}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-1.5 bg-white flex items-center justify-between gap-1">
                      <span className="truncate text-[10px] font-medium text-[#121212]">
                        {photo.filename.replace('.webp', '')}
                      </span>
                      <span className="shrink-0 rounded bg-black/5 px-1 py-0.2 text-[9px] font-semibold text-black/60">
                        {photo.orientation === 'vertical' ? 'V' : 'H'}
                      </span>
                    </div>
                    {isSelected && (
                      <div className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#E5532D] text-white shadow">
                        <Check className="h-3 w-3" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
