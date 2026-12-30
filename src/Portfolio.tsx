import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight, ChevronDown, X, ZoomIn, ZoomOut } from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  dishes,
  filterDishes,
  type Dish,
  type FoodType,
  type Region,
} from "@/data/portfolio";

const regions = [...new Set(dishes.map((dish) => dish.region))];
const foodTypes = [...new Set(dishes.map((dish) => dish.type))];

function selectedFilter<T extends string>(
  value: string,
  options: readonly T[],
): T | "All" {
  if (value === "All") return "All";
  const selected = options.find((option) => option === value);
  if (selected === undefined) throw new Error(`Invalid filter value: ${value}`);
  return selected;
}

function DishPhoto({ dish }: { dish: Dish }) {
  return (
    <div className="dish-plate">
      <div className="hero-plate">
        <img
          src={dish.image ?? "/photo-coming-soon.svg"}
          alt={dish.image ? dish.title : `Photo of ${dish.title} coming soon`}
          className="hero-featured-image"
        />
      </div>
    </div>
  );
}

function DishCard({ dish, index }: { dish: Dish; index: number }) {
  const [zoom, setZoom] = useState(1);
  const [dragging, setDragging] = useState(false);
  const photoRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    x: number;
    y: number;
    left: number;
    top: number;
  } | null>(null);

  useLayoutEffect(() => {
    const photo = photoRef.current;
    if (photo) {
      photo.scrollLeft = (photo.scrollWidth - photo.clientWidth) / 2;
      photo.scrollTop = (photo.scrollHeight - photo.clientHeight) / 2;
    }
  }, [zoom]);

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (zoom === 1 || event.pointerType === "touch" || event.button !== 0)
      return;
    const photo = event.currentTarget;
    dragRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      left: photo.scrollLeft,
      top: photo.scrollTop,
    };
    photo.setPointerCapture(event.pointerId);
    setDragging(true);
    event.preventDefault();
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    event.currentTarget.scrollLeft = drag.left - (event.clientX - drag.x);
    event.currentTarget.scrollTop = drag.top - (event.clientY - drag.y);
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId !== event.pointerId) return;
    dragRef.current = null;
    setDragging(false);
  }

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) {
          setZoom(1);
          setDragging(false);
          dragRef.current = null;
        }
      }}
    >
      <DialogTrigger asChild>
        <button
          className="dish-card group"
          type="button"
          aria-label={`View ${dish.title}`}
        >
          <div className="dish-photo">
            <DishPhoto dish={dish} />
            <span className="photo-open">
              <ArrowUpRight size={19} aria-hidden="true" />
            </span>
          </div>
          <div className="dish-meta">
            <span>
              {dish.region} · {dish.type}
            </span>
            <span>
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(dishes.length).padStart(2, "0")}
            </span>
          </div>
          <div className="dish-heading">
            <h3>{dish.title}</h3>
            <ArrowUpRight size={18} aria-hidden="true" />
          </div>
          <p>{dish.description}</p>
        </button>
      </DialogTrigger>
      <DialogContent
        className="dish-dialog max-h-[90vh] overflow-y-auto sm:max-w-xl"
        showCloseButton={false}
      >
        <div className="dish-dialog-header">
          <span className="eyebrow">DALLA CUCINA</span>
          <DialogClose asChild>
            <button
              type="button"
              className="dish-dialog-close"
              aria-label="Close"
            >
              <X size={20} aria-hidden="true" />
            </button>
          </DialogClose>
        </div>
        <div
          className="dialog-photo"
          ref={photoRef}
          tabIndex={zoom > 1 ? 0 : undefined}
          role={zoom > 1 ? "region" : undefined}
          aria-label={
            zoom > 1 ? "Zoomed photo, use arrow keys to move around" : undefined
          }
          data-zoomed={zoom > 1}
          data-dragging={dragging}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
          onDragStart={(event) => event.preventDefault()}
        >
          <div
            className="dialog-photo-scale"
            style={{ width: `${zoom * 100}%`, height: `${zoom * 100}%` }}
          >
            <DishPhoto dish={dish} />
          </div>
        </div>
        {dish.image && (
          <div
            className="dish-zoom-controls"
            role="group"
            aria-label="Photo zoom"
          >
            <button
              type="button"
              onClick={() => setZoom((value) => Math.max(1, value - 0.5))}
              disabled={zoom === 1}
              aria-label="Zoom out"
            >
              <ZoomOut size={18} aria-hidden="true" />
            </button>
            <span aria-live="polite">{zoom * 100}%</span>
            <button
              type="button"
              onClick={() => setZoom((value) => Math.min(2, value + 0.5))}
              disabled={zoom === 2}
              aria-label="Zoom in"
            >
              <ZoomIn size={18} aria-hidden="true" />
            </button>
            {zoom > 1 && (
              <span className="dish-zoom-hint">
                Drag, scroll or swipe to move
              </span>
            )}
          </div>
        )}
        <div className="dish-dialog-details">
          <p className="eyebrow">
            {dish.region} · {dish.type}
          </p>
          <DialogTitle className="font-display text-3xl">
            {dish.title}
          </DialogTitle>
          <DialogDescription>{dish.description}</DialogDescription>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function Portfolio() {
  const [region, setRegion] = useState<Region | "All">("All");
  const [foodType, setFoodType] = useState<FoodType | "All">("All");
  const visibleDishes = filterDishes(dishes, region, foodType);

  function clearFilters() {
    setRegion("All");
    setFoodType("All");
  }

  return (
    <main id="main">
      <section className="portfolio-page">
        <div className="section-wrap">
          <p className="eyebrow">
            <span className="eyebrow-line" /> DALLA CUCINA
          </p>
          <h1>
            Made with heart. <em>Meant to be shared.</em>
          </h1>
          <p className="section-description">
            Explore Italian-inspired dishes and American favorites, all made
            with fresh ingredients.
          </p>
          <h2 className="portfolio-gallery-title">From the kitchen</h2>
          <div className="portfolio-filters">
            <div className="portfolio-filter">
              <label htmlFor="portfolio-region">Region / cuisine</label>
              <div className="portfolio-select">
                <select
                  id="portfolio-region"
                  value={region}
                  onChange={(event) =>
                    setRegion(
                      selectedFilter(event.currentTarget.value, regions),
                    )
                  }
                >
                  <option value="All">All regions</option>
                  {regions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </div>
            </div>
            <div className="portfolio-filter">
              <label htmlFor="portfolio-food-type">Type of food</label>
              <div className="portfolio-select">
                <select
                  id="portfolio-food-type"
                  value={foodType}
                  onChange={(event) =>
                    setFoodType(
                      selectedFilter(event.currentTarget.value, foodTypes),
                    )
                  }
                >
                  <option value="All">All types</option>
                  {foodTypes.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <ChevronDown size={16} aria-hidden="true" />
              </div>
            </div>
          </div>
          <div className="portfolio-results">
            <p role="status">
              {visibleDishes.length}{" "}
              {visibleDishes.length === 1 ? "dish" : "dishes"}
            </p>
            {(region !== "All" || foodType !== "All") && (
              <button type="button" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>
          {visibleDishes.length > 0 ? (
            <div className="dish-grid">
              {visibleDishes.map((dish) => (
                <DishCard
                  key={dish.id}
                  dish={dish}
                  index={dishes.indexOf(dish)}
                />
              ))}
            </div>
          ) : (
            <p className="portfolio-empty">
              No dishes match these filters. Try another combination or clear
              your filters.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
