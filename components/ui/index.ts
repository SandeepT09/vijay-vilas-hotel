/**
 * Vijay Vilas Design System — public UI barrel.
 * Tree-shake friendly named exports only.
 */

/* Buttons */
export { Button, buttonVariants } from "./button";
export type { ButtonProps } from "./button";
export { LuxuryButton } from "./luxury-button";
export { LoadingButton } from "./loading-button";
export { IconButton } from "./icon-button";
export { AnimatedButton } from "./animated-button";

/* Typography & icons */
export { Typography, typographyVariants } from "./typography";
export { Icon } from "./icon";

/* Form */
export { Label } from "./label";
export { Field } from "./field";
export { Input } from "./input";
export type { InputProps } from "./input";
export { Textarea } from "./textarea";
export type { TextareaProps } from "./textarea";
export {
  Select,
  SelectGroup,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  LuxurySelect,
} from "./select";
export { Checkbox } from "./checkbox";
export { RadioGroup, RadioGroupItem } from "./radio-group";
export { Switch } from "./switch";
export { SearchInput } from "./search-input";
export { PhoneInput } from "./phone-input";
export { OtpInput } from "./otp-input";
export { CalendarInput } from "./calendar-input";

/* Cards */
export {
  Card,
  LuxuryCard,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./card";
export { GlassCard } from "./glass-card";
export { FeatureCard } from "./feature-card";
export { RoomCard } from "./room-card";
export { ExperienceCard } from "./experience-card";
export { OfferCard } from "./offer-card";
export { TestimonialCard } from "./testimonial-card";
export { GalleryCard } from "./gallery-card";
export { RestaurantCard } from "./restaurant-card";

/* Badges */
export { Badge, LuxuryBadge, badgeVariants } from "./badge";
export type { BadgeProps } from "./badge";

/* Feedback & overlays */
export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "./dialog";
export {
  Drawer,
  DrawerPortal,
  DrawerOverlay,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
} from "./drawer";
export {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "./tooltip";
export {
  Toast,
  ToastProvider,
  ToastViewport,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
} from "./toast";
export { Toaster } from "./toaster";
export { useToast, toast } from "./use-toast";
export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./accordion";
export { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs";

/* Misc */
export { Divider } from "./divider";
export { Breadcrumb } from "./breadcrumb";
export type { BreadcrumbItem } from "./breadcrumb";
export { Avatar, AvatarImage, AvatarFallback } from "./avatar";
export { Rating } from "./rating";
export { PriceLabel } from "./price-label";
export { SectionHeader } from "./section-header";
export { AnimatedCounter } from "./animated-counter";
export { Progress } from "./progress";
export { Skeleton } from "./skeleton";
export { ImagePlaceholder } from "./image-placeholder";
export { Pagination } from "./pagination";
export { CarouselControls } from "./carousel-controls";
