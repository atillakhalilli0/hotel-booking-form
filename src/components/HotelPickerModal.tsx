import React from 'react';
import { TbCheck, TbBuildingSkyscraper, TbSparkles } from 'react-icons/tb';
import type { Hotel } from '../types';
import { HOTEL_IMAGES, IMAGES } from '../lib/images';
import { Modal } from './ui/Modal';
import { SmartImage } from './ui/SmartImage';
import { Button } from './ui/Button';
import { formatPrice } from '../utils/calculations';

interface HotelPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  destinationName: string;
  hotels: Hotel[];
  selectedHotelId?: number | null;
  targetLabel: string;
  onSelectHotel: (hotel: Hotel) => void;
  onApplyToAll?: (hotel: Hotel) => void;
}

export const HotelPickerModal: React.FC<HotelPickerModalProps> = ({
  isOpen,
  onClose,
  destinationName,
  hotels,
  selectedHotelId,
  targetLabel,
  onSelectHotel,
  onApplyToAll,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="lg"
      title={`Hotels in ${destinationName}`}
      subtitle={`Choose accommodation for ${targetLabel}`}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        {hotels.map((hotel) => {
          const isSelected = hotel.id === selectedHotelId;
          const imageAsset = HOTEL_IMAGES[hotel.id] ?? IMAGES.heroSuite;

          return (
            <div
              key={hotel.id}
              className={[
                'group flex flex-col rounded-[var(--radius-md)] border overflow-hidden transition-all bg-surface',
                isSelected
                  ? 'border-primary ring-2 ring-primary/25'
                  : 'border-border hover:border-border-strong',
              ].join(' ')}
            >
              <div className="relative overflow-hidden">
                <SmartImage
                  asset={imageAsset}
                  aspectClassName="aspect-[16/10]"
                  imgClassName="group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-surface/95 text-text border border-border font-mono text-xs font-semibold tabular-nums shadow-xs">
                  {formatPrice(hotel.price)}/night
                </div>
                {isSelected && (
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary text-primary-contrast text-xs font-semibold">
                    <TbCheck className="w-3.5 h-3.5" />
                    Selected
                  </div>
                )}
              </div>

              <div className="p-4 flex flex-col flex-1 justify-between gap-4">
                <div>
                  <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-text-muted">
                    <TbBuildingSkyscraper className="w-3.5 h-3.5 text-primary" />
                    {destinationName}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-text mt-1">
                    {hotel.name}
                  </h3>
                </div>

                <div className="flex flex-col gap-2">
                  <Button
                    variant={isSelected ? 'outline' : 'primary'}
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      onSelectHotel(hotel);
                      onClose();
                    }}
                  >
                    {isSelected ? 'Keep for this day' : `Select for ${targetLabel}`}
                  </Button>

                  {onApplyToAll && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full text-xs"
                      leftIcon={<TbSparkles className="w-3.5 h-3.5 text-accent" />}
                      onClick={() => {
                        onApplyToAll(hotel);
                        onClose();
                      }}
                    >
                      Apply to all days
                    </Button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
};
