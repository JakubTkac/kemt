import React from 'react'
import {
  // People & Community
  Users, UsersRound, User, UserRound, UserCheck, UserPlus, UserCog,
  Contact, ContactRound, Handshake, Heart, HeartHandshake, Accessibility,
  Baby, PersonStanding,
  // Education & Science
  GraduationCap, BookOpen, BookOpenText, BookText, BookMarked, BookCopy,
  BookCheck, BookUser, Notebook, NotebookPen, FlaskConical, Microscope,
  Brain, BrainCircuit, BrainCog, Atom, Library, School, Pencil, PenTool,
  Ruler, Languages, SpellCheck, Presentation, ClipboardList,
  // Technology & Computing
  Monitor, MonitorSmartphone, Laptop, Tablet, Smartphone, Code, CodeXml,
  Terminal, TerminalSquare, Server, ServerCog, Wifi, Cpu, CircuitBoard,
  Database, HardDrive, Cloud, CloudUpload, CloudDownload, Network, Router,
  Binary, Bug, QrCode, Fingerprint, Bluetooth, Usb, Plug, Zap, Power, Bot,
  // Security
  Shield, ShieldCheck, ShieldAlert, Lock, Unlock, Key, KeyRound, Scan,
  Eye, EyeOff,
  // Communication
  Mail, MailOpen, MailPlus, Phone, PhoneCall, MessageCircle, MessageSquare,
  Megaphone, Globe, Send, AtSign, Rss, Radio, Podcast, Bell, BellRing,
  Satellite, Antenna, Share2,
  // Achievement & Charts
  Trophy, Award, Medal, Crown, Star, StarHalf, Sparkles, Flame, Gem,
  Target, TrendingUp, TrendingDown, BarChart3, LineChart, PieChart, AreaChart,
  ThumbsUp, ThumbsDown, BadgeCheck, BadgeInfo, BadgeAlert,
  // Arrows & Navigation
  ArrowRight, ArrowLeft, ArrowUp, ArrowDown, ArrowUpRight, ChevronRight,
  ChevronLeft, ChevronsRight, MoveRight, Undo2, Redo2, RefreshCcw, Repeat,
  // Time & Calendar
  Calendar, CalendarDays, CalendarCheck, CalendarClock, CalendarRange,
  CalendarSearch, Clock, Timer, Hourglass, AlarmClock, History,
  // Places & Buildings
  MapPin, Map, Compass, Navigation, Building, Building2, Landmark, Church,
  Hotel, Warehouse, Factory, Construction, Home, Store,
  // Files & Documents
  File, FileText, FileCheck, FilePlus, FileSearch, FileSpreadsheet,
  Folder, FolderOpen, Clipboard, ClipboardCheck, Newspaper, Scroll, ScrollText,
  // Media
  Image, Camera, Video, Film, Music, Headphones, Mic, Volume2, Play, Pause,
  GalleryHorizontal,
  // Actions & UI
  Link, ExternalLink, Download, Upload, Search, Filter, Settings,
  SlidersHorizontal, Wrench, Hammer, Settings2, Printer, Bookmark, Flag,
  Pin, Tag, Tags, Hash, Trash2, Copy, Scissors,
  // Status & Feedback
  Check, CheckCircle2, XCircle, AlertTriangle, AlertCircle, Info, HelpCircle,
  Plus, Minus, CircleDot, Loader,
  // Business & Work
  Briefcase, BriefcaseBusiness, BriefcaseMedical, Banknote, Euro, CreditCard,
  Wallet, Receipt, ShoppingCart, Package, Gift, Percent, Calculator, Scale,
  // Creative & Design
  Lightbulb, Palette, Puzzle, Brush, Paintbrush, Figma, Layout, Grid3X3,
  Layers, Shapes, Wand2,
  // Transportation
  Car, Bus, TrainFront, Plane, Ship, Bike, Truck, Rocket,
  // Nature & Weather
  Sun, Moon, CloudRain, Snowflake, Wind, Thermometer, Droplet, Leaf,
  Flower2, Trees, Mountain, Waves, Earth, Recycle,
  // Health & Wellness
  HeartPulse, Activity, Stethoscope, Pill, Syringe, Cross, Ambulance,
  // Food & Drink
  Coffee, Utensils, Wine, Pizza, Apple, Cake,
  // Social Media & Brands
  Facebook, Instagram, Twitter, Youtube, Linkedin, Github, Gitlab, Twitch,
  Slack, Dribbble, Chrome,
  // Address & Location (extended)
  MapPinned, Locate, LocateFixed, Signpost, SignpostBig, Route, Waypoints,
  DoorOpen, DoorClosed, ParkingSquare, Fuel,
  // Identity & Users (extended)
  CircleUser, CircleUserRound, SquareUser, UserMinus, UserX, UserSearch,
  // Documents (extended)
  FilePen, FileOutput, FileInput, FileQuestion, FileBadge, ClipboardPen,
  NotepadText, StickyNote, NotebookTabs, BookOpenCheck, BookA,
  // Tech (extended)
  Workflow, GitBranch, GitFork, GitMerge, GitPullRequest, Cable, Unplug,
  ServerCrash, DatabaseZap, DatabaseBackup, MonitorCheck, TabletSmartphone,
  GlobeLock, Cctv, ScanFace, ScanEye, ScanLine, RadioTower, Signal, WifiOff, Tv,
  // Security (extended)
  ShieldHalf, ShieldPlus, LockKeyhole, UnlockKeyhole,
  // Communication (extended)
  MailCheck, MailWarning, PhoneIncoming, PhoneOutgoing, BellOff, BellPlus, MicOff,
  // Writing & Text
  PencilLine, PencilRuler, Eraser, Highlighter, Stamp, Type, Quote,
  // Math & Science (extended)
  Pi, Sigma, FunctionSquare, Gauge,
  // Misc (extended)
  Backpack, Armchair, LampDesk, Ticket, Clapperboard, Tent, MountainSnow,
  TreePine, Sprout, Sunrise, Sunset, CloudSun, Rainbow, Umbrella, Footprints,
  PawPrint, Dumbbell, Hand, Pointer, Siren, Kanban, LayoutDashboard,
  LayoutGrid, Group, Ungroup,
  // Laboratory & Research
  Dna, TestTube, TestTube2, TestTubes, TestTubeDiagonal, Biohazard, Radiation,
  Hospital,
  // Electronics & Power
  Battery, BatteryCharging, BatteryFull, BatteryLow, BatteryWarning, Bolt,
  PowerOff, CirclePower, Nut,
  // Dev Tools (extended)
  GitCompare, GitCommit, GitCommitVertical, Code2, Codepen, Codesandbox,
  BugOff, BugPlay,
  // Charts (extended)
  BarChartHorizontal, BarChartBig, GanttChart, CircleGauge, CandlestickChart,
  // Search & Filter (extended)
  ZoomIn, ZoomOut, SearchCheck, SearchX, ListFilter, SortAsc, SortDesc,
  // 3D Shapes
  Cone, Cylinder, Cuboid, Pyramid,
  // Security (extended)
  Keyboard, KeySquare, LockOpen, EarthLock,
  // Expressions (extended)
  SmilePlus, Meh, Angry, Annoyed, HeartCrack, HeartOff,
  // Campus & Events
  Gamepad2, Drama, Theater, Castle, Fence, SlidersVertical, Share, Link2, Import,
  TreeDeciduous, Clover, Shrub,
  // Expressions
  Smile, Frown, Laugh, PartyPopper,
  // Layout & Structure
  List, ListOrdered, ListChecks, Table, Columns3, Rows3, Maximize, Minimize,
  PanelLeft, PanelRight, Blocks, Component, Box, Boxes, Square, Circle,
  Triangle, Hexagon, Infinity,
} from 'lucide-react'
import type { IconName } from '@/fields/iconField'

const iconMap: Record<IconName, React.ElementType> = {
  // People & Community
  users: Users, usersRound: UsersRound, user: User, userRound: UserRound,
  userCheck: UserCheck, userPlus: UserPlus, userCog: UserCog,
  contact: Contact, contactRound: ContactRound, handshake: Handshake,
  heart: Heart, heartHandshake: HeartHandshake, accessibility: Accessibility,
  baby: Baby, personStanding: PersonStanding,
  // Education & Science
  graduationCap: GraduationCap, bookOpen: BookOpen, bookOpenText: BookOpenText,
  bookText: BookText, bookMarked: BookMarked, bookCopy: BookCopy,
  bookCheck: BookCheck, bookUser: BookUser, notebook: Notebook,
  notebookPen: NotebookPen, flask: FlaskConical, microscope: Microscope,
  brain: Brain, brainCircuit: BrainCircuit, brainCog: BrainCog, atom: Atom,
  library: Library, school: School, pencil: Pencil, penTool: PenTool,
  ruler: Ruler, languages: Languages, spellCheck: SpellCheck,
  presentation: Presentation, clipboardList: ClipboardList,
  // Technology & Computing
  monitor: Monitor, monitorSmartphone: MonitorSmartphone, laptop: Laptop,
  tablet: Tablet, smartphone: Smartphone, code: Code, codeXml: CodeXml,
  terminal: Terminal, terminalSquare: TerminalSquare, server: Server,
  serverCog: ServerCog, wifi: Wifi, cpu: Cpu, circuitBoard: CircuitBoard,
  database: Database, hardDrive: HardDrive, cloud: Cloud,
  cloudUpload: CloudUpload, cloudDownload: CloudDownload, network: Network,
  router: Router, binary: Binary, bug: Bug, qrCode: QrCode,
  fingerprint: Fingerprint, bluetooth: Bluetooth, usb: Usb, plug: Plug,
  zap: Zap, power: Power, bot: Bot,
  // Security
  shield: Shield, shieldCheck: ShieldCheck, shieldAlert: ShieldAlert,
  lock: Lock, unlock: Unlock, key: Key, keyRound: KeyRound, scan: Scan,
  eye: Eye, eyeOff: EyeOff,
  // Communication
  mail: Mail, mailOpen: MailOpen, mailPlus: MailPlus, phone: Phone,
  phoneCall: PhoneCall, messageCircle: MessageCircle, messageSquare: MessageSquare,
  megaphone: Megaphone, globe: Globe, send: Send, atSign: AtSign, rss: Rss,
  radio: Radio, podcast: Podcast, bell: Bell, bellRing: BellRing,
  satellite: Satellite, antenna: Antenna, share2: Share2,
  // Achievement & Charts
  trophy: Trophy, award: Award, medal: Medal, crown: Crown, star: Star,
  starHalf: StarHalf, sparkles: Sparkles, flame: Flame, gem: Gem,
  target: Target, trendingUp: TrendingUp, trendingDown: TrendingDown,
  chartBar: BarChart3, chartLine: LineChart, chartPie: PieChart, chartArea: AreaChart,
  thumbsUp: ThumbsUp, thumbsDown: ThumbsDown, badgeCheck: BadgeCheck,
  badgeInfo: BadgeInfo, badgeAlert: BadgeAlert,
  // Arrows & Navigation
  arrowRight: ArrowRight, arrowLeft: ArrowLeft, arrowUp: ArrowUp,
  arrowDown: ArrowDown, arrowUpRight: ArrowUpRight, chevronRight: ChevronRight,
  chevronLeft: ChevronLeft, chevronsRight: ChevronsRight, moveRight: MoveRight,
  undo2: Undo2, redo2: Redo2, refreshCcw: RefreshCcw, repeat: Repeat,
  // Time & Calendar
  calendar: Calendar, calendarDays: CalendarDays, calendarCheck: CalendarCheck,
  calendarClock: CalendarClock, calendarRange: CalendarRange,
  calendarSearch: CalendarSearch, clock: Clock, timer: Timer,
  hourglass: Hourglass, alarmClock: AlarmClock, history: History,
  // Places & Buildings
  mapPin: MapPin, map: Map, compass: Compass, navigation: Navigation,
  building: Building, building2: Building2, landmark: Landmark, church: Church,
  hotel: Hotel, warehouse: Warehouse, factory: Factory,
  construction: Construction, home: Home, store: Store,
  // Files & Documents
  file: File, fileText: FileText, fileCheck: FileCheck, filePlus: FilePlus,
  fileSearch: FileSearch, fileSpreadsheet: FileSpreadsheet, folder: Folder,
  folderOpen: FolderOpen, clipboard: Clipboard, clipboardCheck: ClipboardCheck,
  newspaper: Newspaper, scroll: Scroll, scrollText: ScrollText,
  // Media
  image: Image, camera: Camera, video: Video, film: Film, music: Music,
  headphones: Headphones, mic: Mic, volume2: Volume2, play: Play, pause: Pause,
  galleryHorizontal: GalleryHorizontal,
  // Actions & UI
  link: Link, externalLink: ExternalLink, download: Download, upload: Upload,
  search: Search, filter: Filter, settings: Settings,
  slidersHorizontal: SlidersHorizontal, wrench: Wrench, hammer: Hammer,
  cog: Settings2, printer: Printer, bookmark: Bookmark, flag: Flag, pin: Pin,
  tag: Tag, tags: Tags, hash: Hash, trash2: Trash2, copy: Copy, scissors: Scissors,
  // Status & Feedback
  check: Check, checkCircle2: CheckCircle2, xCircle: XCircle,
  alertTriangle: AlertTriangle, alertCircle: AlertCircle, info: Info,
  helpCircle: HelpCircle, plus: Plus, minus: Minus, circleDot: CircleDot,
  loader: Loader,
  // Business & Work
  briefcase: Briefcase, briefcaseBusiness: BriefcaseBusiness,
  briefcaseMedical: BriefcaseMedical, banknote: Banknote, euro: Euro,
  creditCard: CreditCard, wallet: Wallet, receipt: Receipt,
  shoppingCart: ShoppingCart, package: Package, gift: Gift, percent: Percent,
  calculator: Calculator, scale: Scale,
  // Creative & Design
  lightbulb: Lightbulb, palette: Palette, puzzle: Puzzle, brush: Brush,
  paintbrush: Paintbrush, figma: Figma, layout: Layout, grid3x3: Grid3X3,
  layers: Layers, shapes: Shapes, wand2: Wand2,
  // Transportation
  car: Car, bus: Bus, trainFront: TrainFront, plane: Plane, ship: Ship,
  bike: Bike, truck: Truck, rocket: Rocket,
  // Nature & Weather
  sun: Sun, moon: Moon, cloudRain: CloudRain, snowflake: Snowflake, wind: Wind,
  thermometer: Thermometer, droplet: Droplet, leaf: Leaf, flower2: Flower2,
  trees: Trees, mountain: Mountain, waves: Waves, earth: Earth, recycle: Recycle,
  // Health & Wellness
  heartPulse: HeartPulse, activity: Activity, stethoscope: Stethoscope,
  pill: Pill, syringe: Syringe, cross: Cross, ambulance: Ambulance,
  // Food & Drink
  coffee: Coffee, utensils: Utensils, wine: Wine, pizza: Pizza, apple: Apple,
  cake: Cake,
  // Social Media & Brands
  facebook: Facebook, instagram: Instagram, twitter: Twitter, youtube: Youtube,
  linkedin: Linkedin, github: Github, gitlab: Gitlab, twitch: Twitch,
  slack: Slack, dribbble: Dribbble, chrome: Chrome,
  // Address & Location (extended)
  mapPinned: MapPinned, locate: Locate, locateFixed: LocateFixed,
  signpost: Signpost, signpostBig: SignpostBig, route: Route,
  waypoints: Waypoints, doorOpen: DoorOpen, doorClosed: DoorClosed,
  parkingSquare: ParkingSquare, fuel: Fuel,
  // Identity & Users (extended)
  circleUser: CircleUser, circleUserRound: CircleUserRound,
  squareUser: SquareUser, userMinus: UserMinus, userX: UserX,
  userSearch: UserSearch,
  // Documents (extended)
  filePen: FilePen, fileOutput: FileOutput, fileInput: FileInput,
  fileQuestion: FileQuestion, fileBadge: FileBadge, clipboardPen: ClipboardPen,
  notepadText: NotepadText, stickyNote: StickyNote, notebookTabs: NotebookTabs,
  bookOpenCheck: BookOpenCheck, bookA: BookA,
  // Tech (extended)
  workflow: Workflow, gitBranch: GitBranch, gitFork: GitFork,
  gitMerge: GitMerge, gitPullRequest: GitPullRequest, cable: Cable,
  unplug: Unplug, serverCrash: ServerCrash, databaseZap: DatabaseZap,
  databaseBackup: DatabaseBackup, monitorCheck: MonitorCheck,
  tabletSmartphone: TabletSmartphone, globeLock: GlobeLock, cctv: Cctv,
  scanFace: ScanFace, scanEye: ScanEye, scanLine: ScanLine,
  radioTower: RadioTower, signal: Signal, wifiOff: WifiOff, tv: Tv,
  // Security (extended)
  shieldHalf: ShieldHalf, shieldPlus: ShieldPlus,
  lockKeyhole: LockKeyhole, unlockKeyhole: UnlockKeyhole,
  // Communication (extended)
  mailCheck: MailCheck, mailWarning: MailWarning,
  phoneIncoming: PhoneIncoming, phoneOutgoing: PhoneOutgoing,
  bellOff: BellOff, bellPlus: BellPlus, micOff: MicOff,
  // Writing & Text
  pencilLine: PencilLine, pencilRuler: PencilRuler, eraser: Eraser,
  highlighter: Highlighter, stamp: Stamp, type: Type, quote: Quote,
  // Math & Science (extended)
  pi: Pi, sigma: Sigma, functionSquare: FunctionSquare, gauge: Gauge,
  // Misc (extended)
  backpack: Backpack, armchair: Armchair, lampDesk: LampDesk, ticket: Ticket,
  clapperboard: Clapperboard, tent: Tent, mountainSnow: MountainSnow,
  treePine: TreePine, sprout: Sprout, sunrise: Sunrise, sunset: Sunset,
  cloudSun: CloudSun, rainbow: Rainbow, umbrella: Umbrella,
  footprints: Footprints, pawPrint: PawPrint, dumbbell: Dumbbell,
  hand: Hand, pointer: Pointer, siren: Siren, kanban: Kanban,
  layoutDashboard: LayoutDashboard, layoutGrid: LayoutGrid,
  group: Group, ungroup: Ungroup,
  // Laboratory & Research
  dna: Dna, testTube: TestTube, testTube2: TestTube2, testTubes: TestTubes,
  testTubeDiagonal: TestTubeDiagonal, biohazard: Biohazard, radiation: Radiation,
  hospital: Hospital,
  // Electronics & Power
  battery: Battery, batteryCharging: BatteryCharging, batteryFull: BatteryFull,
  batteryLow: BatteryLow, batteryWarning: BatteryWarning, bolt: Bolt,
  powerOff: PowerOff, circlePower: CirclePower, nut: Nut,
  // Dev Tools (extended)
  gitCompare: GitCompare, gitCommit: GitCommit,
  gitCommitVertical: GitCommitVertical, code2: Code2, codepen: Codepen,
  codesandbox: Codesandbox, bugOff: BugOff, bugPlay: BugPlay,
  // Charts (extended)
  barChartHorizontal: BarChartHorizontal, barChartBig: BarChartBig,
  ganttChart: GanttChart, circleGauge: CircleGauge,
  candlestickChart: CandlestickChart,
  // Search & Filter (extended)
  zoomIn: ZoomIn, zoomOut: ZoomOut, searchCheck: SearchCheck,
  searchX: SearchX, listFilter: ListFilter, sortAsc: SortAsc, sortDesc: SortDesc,
  // 3D Shapes
  cone: Cone, cylinder: Cylinder, cuboid: Cuboid, pyramid: Pyramid,
  // Security (extended)
  keyboard: Keyboard, keySquare: KeySquare, lockOpen: LockOpen, earthLock: EarthLock,
  // Expressions (extended)
  smilePlus: SmilePlus, meh: Meh, angry: Angry, annoyed: Annoyed,
  heartCrack: HeartCrack, heartOff: HeartOff,
  // Campus & Events
  gamepad2: Gamepad2, drama: Drama, theater: Theater, castle: Castle,
  fence: Fence, slidersVertical: SlidersVertical, share: Share, link2: Link2,
  import: Import, treeDeciduous: TreeDeciduous, clover: Clover, shrub: Shrub,
  // Expressions
  smile: Smile, frown: Frown, laugh: Laugh, partyPopper: PartyPopper,
  // Layout & Structure
  list: List, listOrdered: ListOrdered, listChecks: ListChecks, table: Table,
  columns3: Columns3, rows3: Rows3, maximize: Maximize, minimize: Minimize,
  panelLeft: PanelLeft, panelRight: PanelRight, blocks: Blocks,
  component: Component, box: Box, boxes: Boxes, square: Square, circle: Circle,
  triangle: Triangle, hexagon: Hexagon, infinity: Infinity,
}

interface IconProps {
  name: IconName | string
  className?: string
  size?: number
}

export const Icon: React.FC<IconProps> = ({ name, className, size = 24 }) => {
  const IconComponent = iconMap[name as IconName]
  if (!IconComponent) return null
  return <IconComponent className={className} size={size} />
}
