import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import { getPageContent, defaultContent } from "@/pages/api";

interface CountryData {
  country: string;
  company: string;
  website: string;
  priority: number;
  flag?: string;
  slug?: string;
}

const CountrySelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const [countries, setCountries] = useState<CountryData[]>(defaultContent.countrySelector.items);

  useEffect(() => {
    getPageContent('countrySelector').then((c) => setCountries(c.items));
  }, []);

  // Always Saudi Arabia
  const displayCountry = (countries.find(
    (c) => c.country === "SAUDI ARABIA"
  ) || countries[0]) as CountryData;

  const sortedCountries = countries
    .filter((c) => c.country !== "SAUDI ARABIA")
    .sort((a, b) => a.priority - b.priority);

  const handleCountrySelect = (country: CountryData) => {
    window.open(country.website, "_blank", "noopener,noreferrer");
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} className="relative z-50 flex items-center gap-2">
      {/* Always Saudi Arabia Flag */}
      <img
        src={displayCountry.flag}
        alt="Saudi Arabia flag"
        className="w-6 h-6 rounded shadow-sm object-cover"
      />

      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button className="bg-black text-white border-black hover:bg-black/90 px-4 py-2 rounded-full flex items-center gap-2">
            <Globe className="w-6 h-6" />
            <span className="flex items-center gap-1">
              Switch Country <ChevronDown className="h-3 w-3" />
            </span>
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="center"
          className="w-[280px] h-[90vh] bg-white p-2 rounded-lg shadow-lg"
        >
          <ScrollArea className="h-full w-full pr-2">
            <div className="grid gap-1 p-1">
              {sortedCountries.map((country) => (
                <DropdownMenuItem
                  key={country.country}
                  onSelect={(e) => {
                    e.preventDefault();
                    handleCountrySelect(country);
                  }}
                  className="
                    group cursor-pointer
                    bg-white
                    hover:bg-black
                    rounded-md
                    py-4 px-3
                    transition-all
                  "
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="flex items-center w-full"
                  >
                    <img
                      src={country.flag}
                      alt={country.country}
                      className="w-6 h-6 rounded-sm shadow-sm"
                    />

                    <div className="ml-3 flex-1">
                      <div className="text-sm font-medium text-black group-hover:text-white transition-colors">
                        {country.country}
                      </div>
                      <div className="text-xs text-gray-500 group-hover:text-white transition-colors">
                        {country.company}
                      </div>
                    </div>
                  </motion.div>
                </DropdownMenuItem>
              ))}
            </div>
          </ScrollArea>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default CountrySelector;
