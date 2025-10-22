"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "next-themes";
import { useProgressStore } from "@/store/progressStore";
import { 
  Menu, 
  Home, 
  BookOpen, 
  AlertTriangle, 
  Calendar, 
  Calculator, 
  Brain, 
  HelpCircle, 
  Phone,
  User,
  Moon,
  Sun,
  ChevronDown
} from "lucide-react";

interface NavigationProps {
  progress?: number;
}

export function Navigation({ progress = 0 }: NavigationProps) {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);

  // Memoize progress store selector to prevent unnecessary re-renders
  const overallProgress = useProgressStore(useCallback((state) => state.overallProgress, []));

  // Update progress only when it actually changes
  useEffect(() => {
    if (overallProgress !== currentProgress) {
      setCurrentProgress(overallProgress);
    }
  }, [overallProgress, currentProgress]);

  // Memoize navigation items to prevent unnecessary re-renders
  const navigationItems = useMemo(() => [
    { name: "Beranda", href: "/", icon: Home },
    { name: "Dasar Gizi", href: "/dasar-gizi", icon: BookOpen },
    { name: "Wasting", href: "/wasting", icon: AlertTriangle },
    { name: "Menu", href: "/menu", icon: Calendar },
    { name: "Kalkulator", href: "/kalkulator", icon: Calculator },
    { name: "Kuis", href: "/kuis", icon: Brain },
  ], []);

  // Full navigation items for mobile
  const fullNavigationItems = useMemo(() => [
    { name: "Beranda", href: "/", icon: Home },
    { name: "Dasar Gizi", href: "/dasar-gizi", icon: BookOpen },
    { name: "Wasting & Malnutrisi", href: "/wasting", icon: AlertTriangle },
    { name: "Menu 7 Hari", href: "/menu", icon: Calendar },
    { name: "Kalkulator", href: "/kalkulator", icon: Calculator },
    { name: "Kuis", href: "/kuis", icon: Brain },
    { name: "FAQ", href: "/faq", icon: HelpCircle },
    { name: "Kontak", href: "/kontak", icon: Phone },
    { name: "Tentang Pembuat", href: "/tentang-pembuat", icon: User },
  ], []);

  // Secondary navigation items for dropdown or compact view
  const secondaryNavigationItems = useMemo(() => [
    { name: "FAQ", href: "/faq", icon: HelpCircle },
    { name: "Kontak", href: "/kontak", icon: Phone },
    { name: "Tentang Pembuat", href: "/tentang-pembuat", icon: User },
  ], []);

  // Memoize theme toggle handler
  const handleThemeToggle = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  // Memoize mobile menu close handler
  const handleMobileMenuClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  // Memoize navigation item renderer
  const renderNavigationItem = useCallback((item: typeof navigationItems[0]) => {
    const Icon = item.icon;
    const isActive = pathname === item.href;
    
    return (
      <Link
        key={item.name}
        href={item.href}
        className={cn(
          "flex items-center space-x-1.5 px-2 py-1.5 rounded-md text-xs font-medium transition-all duration-200 whitespace-nowrap",
          isActive
            ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 shadow-sm"
            : "text-muted-foreground hover:text-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
        )}
      >
        <Icon className="h-3.5 w-3.5" />
        <span className="leading-tight">{item.name}</span>
      </Link>
    );
  }, [pathname]);

  // Memoize secondary navigation item renderer
  const renderSecondaryNavigationItem = useCallback((item: typeof secondaryNavigationItems[0]) => {
    const Icon = item.icon;
    const isActive = pathname === item.href;
    
    return (
      <DropdownMenuItem key={item.name} asChild>
        <Link
          href={item.href}
          className={cn(
            "flex items-center space-x-2 w-full px-2 py-1.5 text-sm",
            isActive
              ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Icon className="h-4 w-4" />
          <span>{item.name}</span>
        </Link>
      </DropdownMenuItem>
    );
  }, [pathname]);

  // Memoize mobile navigation item renderer
  const renderMobileNavigationItem = useCallback((item: typeof fullNavigationItems[0]) => {
    const Icon = item.icon;
    const isActive = pathname === item.href;
    
    return (
      <Link
        key={item.name}
        href={item.href}
        onClick={handleMobileMenuClose}
        className={cn(
          "flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200",
          isActive
            ? "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 shadow-sm border border-blue-200 dark:border-blue-800"
            : "text-muted-foreground hover:text-foreground hover:bg-gray-100 dark:hover:bg-gray-800"
        )}
      >
        <div className={cn(
          "flex items-center justify-center w-8 h-8 rounded-lg",
          isActive
            ? "bg-blue-600 text-white"
            : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
        )}>
          <Icon className="h-4 w-4" />
        </div>
        <span className="font-medium">{item.name}</span>
      </Link>
    );
  }, [pathname, handleMobileMenuClose]);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-2 sm:px-4">
        <div className="flex items-center space-x-4">
          {/* Logo and Brand */}
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <div className="relative">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">PT</span>
              </div>
              <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500 flex items-center justify-center">
                <span className="text-white text-xs font-bold">+</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-sm text-gray-900 dark:text-white leading-tight">
                Puskesmas Tinggede
              </span>
              <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                Edukasi Gizi
              </span>
            </div>
          </Link>
          
          {/* Progress indicator */}
          {currentProgress > 0 && (
            <div className="hidden lg:flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/20 px-2 py-1 rounded-md">
              <span className="text-xs font-medium text-blue-700 dark:text-blue-300">Progress:</span>
              <div className="w-16">
                <Progress value={currentProgress} className="h-1.5" />
              </div>
              <Badge variant="secondary" className="text-xs bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300 px-1.5 py-0">
                {currentProgress}%
              </Badge>
            </div>
          )}
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center space-x-0.5">
          {navigationItems.map(renderNavigationItem)}
          
          {/* More dropdown for secondary items */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-7 px-2 text-xs">
                <span>Lainnya</span>
                <ChevronDown className="h-3 w-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {secondaryNavigationItems.map(renderSecondaryNavigationItem)}
            </DropdownMenuContent>
          </DropdownMenu>
          
          <div className="flex items-center space-x-1 ml-2 pl-2 border-l">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleThemeToggle}
              className="h-8 w-8"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              <span className="sr-only">Toggle theme</span>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex items-center space-x-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleThemeToggle}
            className="h-8 w-8"
          >
            <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">Toggle theme</span>
          </Button>
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <div className="flex flex-col space-y-6 mt-6">
                {/* Mobile Header */}
                <div className="flex items-center space-x-3 pb-4 border-b">
                  <div className="relative">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-green-600 flex items-center justify-center shadow-lg">
                      <span className="text-white font-bold text-sm">PT</span>
                    </div>
                    <div className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">+</span>
                    </div>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-sm text-gray-900 dark:text-white leading-tight">
                      Puskesmas Tinggede
                    </span>
                    <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                      Edukasi Gizi
                    </span>
                  </div>
                </div>
                
                {/* Mobile Progress */}
                {currentProgress > 0 && (
                  <div className="flex items-center space-x-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Progress Belajar:</span>
                    <div className="flex-1">
                      <Progress value={currentProgress} className="h-2" />
                    </div>
                    <Badge variant="secondary" className="text-xs bg-blue-100 dark:bg-blue-800 text-blue-700 dark:text-blue-300">
                      {currentProgress}%
                    </Badge>
                  </div>
                )}
                
                {/* Mobile Navigation Items */}
                <div className="space-y-1">
                  {fullNavigationItems.map(renderMobileNavigationItem)}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}