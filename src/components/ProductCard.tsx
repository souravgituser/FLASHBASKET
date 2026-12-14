import React from 'react';
import { Product } from '../data/catalog';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  variant?: 'standard' | 'harvest' | 'value';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'standard' }) => {
  const { cart, addToCart, decrementFromCart, setQuickViewProduct } = useStore();
  const quantity = cart[product.id] || 0;

  const openQuickView = () => setQuickViewProduct(product);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openQuickView();
    }
  };

  if (variant === 'harvest') {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={openQuickView}
        onKeyDown={handleKeyDown}
        className="flex flex-col rounded-xl bg-surface-container-low p-space-sm hover:bg-surface-container transition-all group border border-transparent hover:border-surface-container-highest cursor-pointer text-left"
      >
        <div className="w-full aspect-[4/3] rounded-lg bg-surface-container-lowest overflow-hidden mb-space-xs">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        {product.subtitle && (
          <span className="font-label-sm text-label-sm text-secondary font-semibold">
            {product.subtitle}
          </span>
        )}
        <h4 className="font-headline-sm text-headline-sm text-on-surface line-clamp-1 mt-0.5">
          {product.name}
        </h4>
        <span className="font-body-sm text-body-sm text-on-surface-variant">{product.weight}</span>
        <div className="flex items-center justify-between mt-space-sm pt-space-xs">
          <span className="font-headline-sm text-headline-sm text-on-surface font-bold tnum">
            ₹{product.price}
          </span>
          <QtyStepper
            quantity={quantity}
            onAdd={() => addToCart(product.id)}
            onDecrement={() => decrementFromCart(product.id)}
            compact
          />
        </div>
      </div>
    );
  }

  if (variant === 'value') {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={openQuickView}
        onKeyDown={handleKeyDown}
        className="bg-surface-container-lowest p-space-sm rounded-xl flex flex-col justify-between shadow-sm border border-[#EBECEF] hover:shadow-md transition-all group cursor-pointer text-left"
      >
        <div>
          <div className="relative w-full aspect-square rounded-lg bg-surface-container-low mb-space-xs overflow-hidden flex items-center justify-center p-2">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          {product.subtitle && (
            <span className="font-label-sm text-label-sm text-secondary font-bold block">
              {product.subtitle}
            </span>
          )}
          <h4 className="font-headline-sm text-headline-sm text-on-surface line-clamp-1">
            {product.name}
          </h4>
          <span className="font-body-sm text-body-sm text-on-surface-variant">{product.weight}</span>
        </div>
        <div className="flex items-center justify-between mt-space-sm pt-space-xs">
          <span className="font-headline-sm text-headline-sm font-bold text-on-surface tnum">
            ₹{product.price}
          </span>
          <QtyStepper
            quantity={quantity}
            onAdd={() => addToCart(product.id)}
            onDecrement={() => decrementFromCart(product.id)}
            compact
          />
        </div>
      </div>
    );
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={openQuickView}
      onKeyDown={handleKeyDown}
      className="bg-surface-container-lowest rounded-2xl p-space-sm flex flex-col justify-between shadow-sm border border-[#EBECEF] hover:shadow-md transition-all group cursor-pointer text-left"
    >
      <div className="relative w-full aspect-square rounded-xl bg-surface-container-low mb-space-xs overflow-hidden flex items-center justify-center">
        {product.discountBadge && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm z-10 font-bold">
            {product.discountBadge}
          </span>
        )}
        {!product.discountBadge && product.tagBadge && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-surface-container-highest text-on-surface font-label-sm text-label-sm z-10 font-bold">
            {product.tagBadge}
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute bottom-2 right-2 bg-surface-container-lowest/90 px-1.5 py-0.5 rounded font-label-sm text-label-sm text-on-surface flex items-center gap-0.5 tnum">
          <span className="material-symbols-outlined text-primary text-[14px]">bolt</span>
          {product.etaMins}m
        </span>
      </div>

      <div className="flex flex-col flex-1 justify-between">
        <div>
          <span className="font-body-sm text-body-sm text-on-surface-variant block">
            {product.weight}
          </span>
          <h3 className="font-headline-sm text-headline-sm text-on-surface line-clamp-2 leading-tight mt-0.5">
            {product.name}
          </h3>
        </div>
        <div className="flex items-center justify-between mt-space-sm pt-space-xs">
          <div className="flex flex-col tnum">
            <span className="font-headline-sm text-headline-sm text-on-surface font-extrabold">
              ₹{product.price}
            </span>
            {product.mrp > product.price && (
              <span className="font-body-sm text-body-sm text-on-surface-variant line-through text-[11px]">
                ₹{product.mrp}
              </span>
            )}
          </div>
          <QtyStepper
            quantity={quantity}
            onAdd={() => addToCart(product.id)}
            onDecrement={() => decrementFromCart(product.id)}
          />
        </div>
      </div>
    </div>
  );
};

interface QtyStepperProps {
  quantity: number;
  onAdd: () => void;
  onDecrement: () => void;
  compact?: boolean;
}

export const QtyStepper: React.FC<QtyStepperProps> = ({
  quantity,
  onAdd,
  onDecrement,
  compact = false,
}) => {
  if (quantity === 0) {
    return (
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onAdd();
        }}
        className={`${
          compact ? 'px-space-md py-1 rounded bg-surface-container-lowest' : 'px-space-md py-1.5 rounded-lg bg-surface-container-low'
        } hover:bg-primary hover:text-on-primary text-primary font-label-md text-label-md transition-colors shadow-sm border border-primary/20`}
      >
        ADD
      </button>
    );
  }

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex items-center gap-1 bg-primary text-on-primary rounded-lg px-1.5 py-1 shadow-sm tnum"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onDecrement();
        }}
        aria-label="Decrease quantity"
        className="w-5 h-5 flex items-center justify-center font-bold hover:bg-primary-container rounded transition-colors"
      >
        -
      </button>
      <span className="font-label-md text-label-md font-bold px-1 min-w-[16px] text-center">
        {quantity}
      </span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onAdd();
        }}
        aria-label="Increase quantity"
        className="w-5 h-5 flex items-center justify-center font-bold hover:bg-primary-container rounded transition-colors"
      >
        +
      </button>
    </div>
  );
};
