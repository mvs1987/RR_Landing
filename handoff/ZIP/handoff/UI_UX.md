# UI/UX Documentation

Generated: 2025-10-27T14:50:31.032Z

## Component Inventory

### animated-counter

**File:** `components/animated-counter.tsx`
**Type:** Client Component
**Exports:** AnimatedCounter

#### Props

- **end** (optional): `number` (default: `number`)

#### Dependencies
- `@/lib/hooks/use-counter-animation`
- `react`

---

### error-boundary

**File:** `components/error-boundary.tsx`
**Type:** Client Component
**Exports:** 

#### Props

- **children** (optional): `ReactNode` (default: `ReactNode`)

#### Dependencies
- `react`
- `lucide-react`

---

### execution-profiles

**File:** `components/execution-profiles.tsx`
**Type:** Client Component
**Exports:** ExecutionProfiles

#### Props

No props defined

#### Dependencies
- `lucide-react`
- `@/components/ui/tooltip`
- `framer-motion`
- `react`

---

### faq-section

**File:** `components/faq-section.tsx`
**Type:** Client Component
**Exports:** FAQSection

#### Props

No props defined

#### Dependencies
- `framer-motion`
- `lucide-react`
- `react`

---

### fee-calculator

**File:** `components/fee-calculator.tsx`
**Type:** Client Component
**Exports:** FeeCalculator

#### Props

No props defined

#### Dependencies
- `react`
- `lucide-react`

---

### footer

**File:** `components/footer.tsx`
**Type:** Client Component
**Exports:** Footer

#### Props

No props defined

#### Dependencies
- `next/link`
- `lucide-react`

---

### header

**File:** `components/header.tsx`
**Type:** Client Component
**Exports:** function

#### Props

No props defined

#### Used By
- `app/api/metrics/summary/route.ts`
- `app/layout.tsx`

#### Dependencies
- `react`
- `next/link`
- `next/image`
- `next/navigation`
- `lucide-react`
- `@/components/ui/button`
- `@/lib/analytics`

---

### hero-section

**File:** `components/hero-section.tsx`
**Type:** Client Component
**Exports:** HeroSection

#### Props

No props defined

#### Dependencies
- `@/components/ui/button`
- `lucide-react`
- `framer-motion`
- `next/image`
- `swr`
- `@/lib/analytics`

---

### metric-chip

**File:** `components/metric-chip.tsx`
**Type:** Server Component
**Exports:** MetricChip

#### Props

- **label** (optional): `string` (default: `string`)

#### Dependencies
- `react`

---

### network-section

**File:** `components/network-section.tsx`
**Type:** Client Component
**Exports:** NetworkSection

#### Props

No props defined

#### Dependencies
- `react`
- `lucide-react`
- `@/components/ui/tooltip`
- `framer-motion`
- `next/link`

---

### referral-section

**File:** `components/referral-section.tsx`
**Type:** Server Component
**Exports:** ReferralSection

#### Props

No props defined

#### Dependencies
- `lucide-react`

---

### savings-card

**File:** `components/savings-card.tsx`
**Type:** Client Component
**Exports:** SavingsCard

#### Props

No props defined

#### Dependencies
- `framer-motion`
- `lucide-react`

---

### security-section

**File:** `components/security-section.tsx`
**Type:** Client Component
**Exports:** SecuritySection

#### Props

No props defined

#### Dependencies
- `react`
- `lucide-react`
- `framer-motion`

---

### sniping-engine-section

**File:** `components/sniping-engine-section.tsx`
**Type:** Client Component
**Exports:** SnipingEngineSection

#### Props

No props defined

#### Dependencies
- `lucide-react`
- `react`
- `@/lib/analytics`

---

### theme-provider

**File:** `components/theme-provider.tsx`
**Type:** Client Component
**Exports:** ThemeProvider

#### Props

No props defined

#### Dependencies
- `react`
- `next-themes`

---

### trading-flow-section

**File:** `components/trading-flow-section.tsx`
**Type:** Client Component
**Exports:** TradingFlowSection

#### Props

No props defined

#### Dependencies
- `lucide-react`
- `react`
- `@/lib/analytics`

---

### trust-bar

**File:** `components/trust-bar.tsx`
**Type:** Client Component
**Exports:** TrustBar

#### Props

No props defined

#### Dependencies
- `react`
- `lucide-react`
- `framer-motion`
- `@/components/ui/tooltip`

---

### accordion

**File:** `components/ui/accordion.tsx`
**Type:** Client Component
**Exports:** Accordion, AccordionItem, AccordionTrigger, AccordionContent

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-accordion`
- `lucide-react`
- `@/lib/utils`

---

### alert-dialog

**File:** `components/ui/alert-dialog.tsx`
**Type:** Client Component
**Exports:** AlertDialog, AlertDialogPortal, AlertDialogOverlay, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogFooter, AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogCancel, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-alert-dialog`
- `@/lib/utils`
- `@/components/ui/button`

---

### alert

**File:** `components/ui/alert.tsx`
**Type:** Server Component
**Exports:** Alert, AlertTitle, AlertDescription

#### Props

No props defined

#### Dependencies
- `react`
- `class-variance-authority`
- `@/lib/utils`

---

### aspect-ratio

**File:** `components/ui/aspect-ratio.tsx`
**Type:** Client Component
**Exports:** AspectRatio

#### Props

No props defined

#### Dependencies
- `@radix-ui/react-aspect-ratio`

---

### avatar

**File:** `components/ui/avatar.tsx`
**Type:** Client Component
**Exports:** Avatar, AvatarImage, AvatarFallback

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-avatar`
- `@/lib/utils`

---

### badge

**File:** `components/ui/badge.tsx`
**Type:** Server Component
**Exports:** Badge, badgeVariants

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-slot`
- `class-variance-authority`
- `@/lib/utils`

---

### breadcrumb

**File:** `components/ui/breadcrumb.tsx`
**Type:** Server Component
**Exports:** Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-slot`
- `lucide-react`
- `@/lib/utils`

---

### button-group

**File:** `components/ui/button-group.tsx`
**Type:** Server Component
**Exports:** ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants, 

#### Props

No props defined

#### Dependencies
- `@radix-ui/react-slot`
- `class-variance-authority`
- `@/lib/utils`
- `@/components/ui/separator`

---

### button

**File:** `components/ui/button.tsx`
**Type:** Server Component
**Exports:** Button, buttonVariants

#### Props

No props defined

#### Used By
- `components/ui/alert-dialog.tsx`

#### Dependencies
- `react`
- `@radix-ui/react-slot`
- `class-variance-authority`
- `@/lib/utils`

---

### calendar

**File:** `components/ui/calendar.tsx`
**Type:** Client Component
**Exports:** Calendar, CalendarDayButton

#### Props

No props defined

#### Dependencies
- `react`
- `react-day-picker`
- `@/lib/utils`
- `@/components/ui/button`
- `lucide-react`

---

### card

**File:** `components/ui/card.tsx`
**Type:** Server Component
**Exports:** Card, CardHeader, CardFooter, CardTitle, CardAction, CardDescription, CardContent, 

#### Props

No props defined

#### Dependencies
- `react`
- `@/lib/utils`

---

### carousel

**File:** `components/ui/carousel.tsx`
**Type:** Client Component
**Exports:** type CarouselApi, Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, 

#### Props

No props defined

#### Dependencies
- `react`
- `lucide-react`
- `@/lib/utils`
- `@/components/ui/button`

---

### chart

**File:** `components/ui/chart.tsx`
**Type:** Client Component
**Exports:** ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle, 

#### Props

No props defined

#### Dependencies
- `react`
- `recharts`
- `@/lib/utils`

---

### checkbox

**File:** `components/ui/checkbox.tsx`
**Type:** Client Component
**Exports:** Checkbox

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-checkbox`
- `lucide-react`
- `@/lib/utils`

---

### collapsible

**File:** `components/ui/collapsible.tsx`
**Type:** Client Component
**Exports:** Collapsible, CollapsibleTrigger, CollapsibleContent

#### Props

No props defined

#### Dependencies
- `@radix-ui/react-collapsible`

---

### command

**File:** `components/ui/command.tsx`
**Type:** Client Component
**Exports:** Command, CommandDialog, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem, CommandShortcut, CommandSeparator, 

#### Props

No props defined

#### Dependencies
- `react`
- `cmdk`
- `lucide-react`
- `@/lib/utils`
- `@/components/ui/dialog`

---

### context-menu

**File:** `components/ui/context-menu.tsx`
**Type:** Client Component
**Exports:** ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuCheckboxItem, ContextMenuRadioItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuShortcut, ContextMenuGroup, ContextMenuPortal, ContextMenuSub, ContextMenuSubContent, ContextMenuSubTrigger, ContextMenuRadioGroup, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-context-menu`
- `lucide-react`
- `@/lib/utils`

---

### dialog

**File:** `components/ui/dialog.tsx`
**Type:** Client Component
**Exports:** Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogOverlay, DialogPortal, DialogTitle, DialogTrigger, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-dialog`
- `lucide-react`
- `@/lib/utils`

---

### drawer

**File:** `components/ui/drawer.tsx`
**Type:** Client Component
**Exports:** Drawer, DrawerPortal, DrawerOverlay, DrawerTrigger, DrawerClose, DrawerContent, DrawerHeader, DrawerFooter, DrawerTitle, DrawerDescription, 

#### Props

No props defined

#### Dependencies
- `react`
- `vaul`
- `@/lib/utils`

---

### dropdown-menu

**File:** `components/ui/dropdown-menu.tsx`
**Type:** Client Component
**Exports:** DropdownMenu, DropdownMenuPortal, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuGroup, DropdownMenuLabel, DropdownMenuItem, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSeparator, DropdownMenuShortcut, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-dropdown-menu`
- `lucide-react`
- `@/lib/utils`

---

### empty

**File:** `components/ui/empty.tsx`
**Type:** Server Component
**Exports:** Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia, 

#### Props

No props defined

#### Dependencies
- `class-variance-authority`
- `@/lib/utils`

---

### field

**File:** `components/ui/field.tsx`
**Type:** Client Component
**Exports:** Field, FieldLabel, FieldDescription, FieldError, FieldGroup, FieldLegend, FieldSeparator, FieldSet, FieldContent, FieldTitle, 

#### Props

No props defined

#### Dependencies
- `react`
- `class-variance-authority`
- `@/lib/utils`
- `@/components/ui/label`
- `@/components/ui/separator`

---

### form

**File:** `components/ui/form.tsx`
**Type:** Client Component
**Exports:** useFormField, Form, FormItem, FormLabel, FormControl, FormDescription, FormMessage, FormField, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-label`
- `@radix-ui/react-slot`
- `@/lib/utils`
- `@/components/ui/label`
- `react-hook-form`

---

### hover-card

**File:** `components/ui/hover-card.tsx`
**Type:** Client Component
**Exports:** HoverCard, HoverCardTrigger, HoverCardContent

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-hover-card`
- `@/lib/utils`

---

### input-group

**File:** `components/ui/input-group.tsx`
**Type:** Client Component
**Exports:** InputGroup, InputGroupAddon, InputGroupButton, InputGroupText, InputGroupInput, InputGroupTextarea, 

#### Props

No props defined

#### Dependencies
- `class-variance-authority`
- `@/lib/utils`
- `@/components/ui/button`
- `@/components/ui/input`
- `@/components/ui/textarea`

---

### input-otp

**File:** `components/ui/input-otp.tsx`
**Type:** Client Component
**Exports:** InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator

#### Props

No props defined

#### Dependencies
- `react`
- `input-otp`
- `lucide-react`
- `@/lib/utils`

---

### input

**File:** `components/ui/input.tsx`
**Type:** Server Component
**Exports:** Input

#### Props

No props defined

#### Dependencies
- `react`
- `@/lib/utils`

---

### item

**File:** `components/ui/item.tsx`
**Type:** Server Component
**Exports:** Item, ItemMedia, ItemContent, ItemActions, ItemGroup, ItemSeparator, ItemTitle, ItemDescription, ItemHeader, ItemFooter, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-slot`
- `class-variance-authority`
- `@/lib/utils`
- `@/components/ui/separator`

---

### kbd

**File:** `components/ui/kbd.tsx`
**Type:** Server Component
**Exports:** Kbd, KbdGroup

#### Props

No props defined

#### Dependencies
- `@/lib/utils`

---

### label

**File:** `components/ui/label.tsx`
**Type:** Client Component
**Exports:** Label

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-label`
- `@/lib/utils`

---

### menubar

**File:** `components/ui/menubar.tsx`
**Type:** Client Component
**Exports:** Menubar, MenubarPortal, MenubarMenu, MenubarTrigger, MenubarContent, MenubarGroup, MenubarSeparator, MenubarLabel, MenubarItem, MenubarShortcut, MenubarCheckboxItem, MenubarRadioGroup, MenubarRadioItem, MenubarSub, MenubarSubTrigger, MenubarSubContent, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-menubar`
- `lucide-react`
- `@/lib/utils`

---

### navigation-menu

**File:** `components/ui/navigation-menu.tsx`
**Type:** Server Component
**Exports:** NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuContent, NavigationMenuTrigger, NavigationMenuLink, NavigationMenuIndicator, NavigationMenuViewport, navigationMenuTriggerStyle, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-navigation-menu`
- `class-variance-authority`
- `lucide-react`
- `@/lib/utils`

---

### pagination

**File:** `components/ui/pagination.tsx`
**Type:** Server Component
**Exports:** Pagination, PaginationContent, PaginationLink, PaginationItem, PaginationPrevious, PaginationNext, PaginationEllipsis, 

#### Props

No props defined

#### Dependencies
- `react`
- `@/lib/utils`
- `@/components/ui/button`
- `lucide-react`

---

### popover

**File:** `components/ui/popover.tsx`
**Type:** Client Component
**Exports:** Popover, PopoverTrigger, PopoverContent, PopoverAnchor

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-popover`
- `@/lib/utils`

---

### progress

**File:** `components/ui/progress.tsx`
**Type:** Client Component
**Exports:** Progress

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-progress`
- `@/lib/utils`

---

### radio-group

**File:** `components/ui/radio-group.tsx`
**Type:** Client Component
**Exports:** RadioGroup, RadioGroupItem

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-radio-group`
- `lucide-react`
- `@/lib/utils`

---

### resizable

**File:** `components/ui/resizable.tsx`
**Type:** Client Component
**Exports:** ResizablePanelGroup, ResizablePanel, ResizableHandle

#### Props

No props defined

#### Dependencies
- `react`
- `lucide-react`
- `react-resizable-panels`
- `@/lib/utils`

---

### scroll-area

**File:** `components/ui/scroll-area.tsx`
**Type:** Client Component
**Exports:** ScrollArea, ScrollBar

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-scroll-area`
- `@/lib/utils`

---

### select

**File:** `components/ui/select.tsx`
**Type:** Client Component
**Exports:** Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectScrollDownButton, SelectScrollUpButton, SelectSeparator, SelectTrigger, SelectValue, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-select`
- `lucide-react`
- `@/lib/utils`

---

### separator

**File:** `components/ui/separator.tsx`
**Type:** Client Component
**Exports:** Separator

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-separator`
- `@/lib/utils`

---

### sheet

**File:** `components/ui/sheet.tsx`
**Type:** Client Component
**Exports:** Sheet, SheetTrigger, SheetClose, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-dialog`
- `lucide-react`
- `@/lib/utils`

---

### sidebar

**File:** `components/ui/sidebar.tsx`
**Type:** Client Component
**Exports:** Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupAction, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarInput, SidebarInset, SidebarMenu, SidebarMenuAction, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem, SidebarMenuSkeleton, SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem, SidebarProvider, SidebarRail, SidebarSeparator, SidebarTrigger, useSidebar, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-slot`
- `class-variance-authority`
- `lucide-react`
- `@/hooks/use-mobile`
- `@/lib/utils`
- `@/components/ui/button`
- `@/components/ui/input`
- `@/components/ui/separator`
- `@/components/ui/skeleton`
- `@/components/ui/sheet`
- `@/components/ui/tooltip`

---

### skeleton

**File:** `components/ui/skeleton.tsx`
**Type:** Server Component
**Exports:** Skeleton

#### Props

No props defined

#### Dependencies
- `@/lib/utils`

---

### slider

**File:** `components/ui/slider.tsx`
**Type:** Client Component
**Exports:** Slider

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-slider`
- `@/lib/utils`

---

### sonner

**File:** `components/ui/sonner.tsx`
**Type:** Client Component
**Exports:** Toaster

#### Props

No props defined

#### Dependencies
- `next-themes`
- `sonner`

---

### spinner

**File:** `components/ui/spinner.tsx`
**Type:** Server Component
**Exports:** Spinner

#### Props

No props defined

#### Dependencies
- `lucide-react`
- `@/lib/utils`

---

### switch

**File:** `components/ui/switch.tsx`
**Type:** Client Component
**Exports:** Switch

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-switch`
- `@/lib/utils`

---

### table

**File:** `components/ui/table.tsx`
**Type:** Client Component
**Exports:** Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption, 

#### Props

No props defined

#### Dependencies
- `react`
- `@/lib/utils`

---

### tabs

**File:** `components/ui/tabs.tsx`
**Type:** Client Component
**Exports:** Tabs, TabsList, TabsTrigger, TabsContent

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-tabs`
- `@/lib/utils`

---

### textarea

**File:** `components/ui/textarea.tsx`
**Type:** Server Component
**Exports:** Textarea

#### Props

No props defined

#### Dependencies
- `react`
- `@/lib/utils`

---

### toast

**File:** `components/ui/toast.tsx`
**Type:** Client Component
**Exports:** type ToastProps, type ToastActionElement, ToastProvider, ToastViewport, Toast, ToastTitle, ToastDescription, ToastClose, ToastAction, 

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-toast`
- `class-variance-authority`
- `lucide-react`
- `@/lib/utils`

---

### toaster

**File:** `components/ui/toaster.tsx`
**Type:** Client Component
**Exports:** Toaster

#### Props

No props defined

#### Dependencies
- `@/hooks/use-toast`
- `@/components/ui/toast`

---

### toggle-group

**File:** `components/ui/toggle-group.tsx`
**Type:** Client Component
**Exports:** ToggleGroup, ToggleGroupItem

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-toggle-group`
- `class-variance-authority`
- `@/lib/utils`
- `@/components/ui/toggle`

---

### toggle

**File:** `components/ui/toggle.tsx`
**Type:** Client Component
**Exports:** Toggle, toggleVariants

#### Props

No props defined

#### Used By
- `components/ui/toggle-group.tsx`

#### Dependencies
- `react`
- `@radix-ui/react-toggle`
- `class-variance-authority`
- `@/lib/utils`

---

### tooltip

**File:** `components/ui/tooltip.tsx`
**Type:** Client Component
**Exports:** Tooltip, TooltipTrigger, TooltipContent, TooltipProvider

#### Props

No props defined

#### Dependencies
- `react`
- `@radix-ui/react-tooltip`
- `@/lib/utils`

---

### use-mobile

**File:** `components/ui/use-mobile.tsx`
**Type:** Server Component
**Exports:** useIsMobile

#### Props

No props defined

#### Dependencies
- `react`

---

### use-toast

**File:** `components/ui/use-toast.ts`
**Type:** Client Component
**Exports:** reducer, useToast, toast

#### Props

No props defined

#### Dependencies
- `react`
- `@/components/ui/toast`

---

### route

**File:** `app/api/metrics/export/route.ts`
**Type:** Server Component
**Exports:** GET

#### Props

No props defined

#### Dependencies
- `next/server`
- `@/lib/rate-limit`
- `@/lib/validation`
- `@/lib/config`
- `@/lib/analytics`

---

### route

**File:** `app/api/metrics/route.ts`
**Type:** Server Component
**Exports:** runtime, dynamic, GET

#### Props

No props defined

#### Dependencies
- `next/server`

---

### route

**File:** `app/api/metrics/summary/route.ts`
**Type:** Server Component
**Exports:** GET

#### Props

No props defined

#### Dependencies
- `next/server`
- `next/headers`
- `@/lib/rate-limit`
- `@/lib/validation`
- `@/lib/config`

---

### layout

**File:** `app/layout.tsx`
**Type:** Server Component
**Exports:** metadata, function

#### Props

No props defined

#### Dependencies
- `react`
- `next`
- `next/font/google`
- `next/headers`
- `next/script`
- `@/lib/config`

---

### page

**File:** `app/methodology/page.tsx`
**Type:** Server Component
**Exports:** metadata, function

#### Props

No props defined

#### Dependencies
- `@/components/header`
- `@/components/footer`
- `lucide-react`
- `@/components/ui/button`
- `next/script`

---

### page

**File:** `app/page.tsx`
**Type:** Server Component
**Exports:** function

#### Props

No props defined

#### Dependencies
- `@/components/header`
- `@/components/hero-section`
- `@/components/trust-bar`
- `next/dynamic`

---

### robots

**File:** `app/robots.ts`
**Type:** Server Component
**Exports:** function

#### Props

No props defined

#### Dependencies
- `next`

---

### sitemap

**File:** `app/sitemap.ts`
**Type:** Server Component
**Exports:** function

#### Props

No props defined

#### Dependencies
- `next`

---

## UI Patterns

### Sticky Glass Header

Header with glass morphism effect and sticky positioning

**Examples:**
- `glass`
- `sticky`
- `backdrop-blur`

**Files:**
- `components/header.tsx`

### Gradient Border Cards

Cards with animated gradient borders

**Examples:**
- `gradient-border-animated`
- `glow-gold`

**Files:**
- `components/ui/card.tsx`
- `components/**/*.tsx`

### 48px Tap Targets

All interactive elements meet minimum 48px touch target size

**Examples:**
- `min-h-12`
- `min-w-12`
- `p-3`

**Files:**
- `components/**/*.tsx`

### Dark Theme with Gold Accents

Consistent dark theme using CSS custom properties

**Examples:**
- `--gold`
- `--background`
- `--foreground`

**Files:**
- `app/globals.css`

### Mobile-First Responsive

Mobile-first design with responsive breakpoints

**Examples:**
- `sm:`
- `md:`
- `lg:`
- `xl:`

**Files:**
- `components/**/*.tsx`
- `app/**/*.tsx`

## Accessibility Features

### Header

- **Focusable:** Yes
- **Keyboard Navigation:** Yes
- **ARIA Labels:** navigation, main menu
- **Role:** `navigation`
- **Screen Reader Support:** Main navigation with logo and menu items

### Skip Link

- **Focusable:** Yes
- **Keyboard Navigation:** Yes
- **ARIA Labels:** skip to main content
- **Screen Reader Support:** Skip to main content link for keyboard users

### Buttons

- **Focusable:** Yes
- **Keyboard Navigation:** Yes
- **ARIA Labels:** button labels
- **Screen Reader Support:** Interactive buttons with clear labels and focus states

### Form Inputs

- **Focusable:** Yes
- **Keyboard Navigation:** Yes
- **ARIA Labels:** input labels, error messages
- **Screen Reader Support:** Form inputs with associated labels and error announcements

## Color Tokens

| Token | Description | Value |
|-------|-------------|-------|
| `--gold` | Primary gold accent | #d4af37 |
| `--gold-text` | Gold text variant | #E3B341 |
| `--background` | Main background | #000000 |
| `--foreground` | Main text color | #ffffff |
| `--muted` | Muted elements | #888888 |
| `--neon-green` | Accent green | #39ff14 |
| `--neon-blue` | Accent blue | #00d4ff |
