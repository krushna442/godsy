// src/components/MobileMenuItem.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { NavLinkItem } from "../types"; 

interface MobileMenuItemProps {
  item: NavLinkItem;
  isActive: (path: string) => boolean;
  onLinkClick: () => void; // Callback to close the overall mobile menu
  level?: number; // For indentation in nested menus
}

const MobileMenuItem: React.FC<MobileMenuItemProps> = ({ item, isActive, onLinkClick, level = 0 }) => {
  const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);
  const paddingLeft = (level + 1) * 16; // Indentation for sub-levels

  const handleToggleSubMenu = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent default link behavior for parent with sub-links
    setIsSubMenuOpen(!isSubMenuOpen);
  };

  if (item.subLinks && item.subLinks.length > 0) {
    return (
      <div className="relative">
        <button
          onClick={handleToggleSubMenu}
          className={`flex justify-between items-center w-full py-2 text-base font-medium transition-colors ${
            isActive(item.href) && !isSubMenuOpen // Active only if not open, otherwise it might look weird
              ? "text-primary bg-primary/10"
              : "text-muted-foreground hover:text-foreground hover:bg-muted"
          }`}
          style={{ paddingLeft: `${paddingLeft}px` }}
        >
          <span className="flex items-center">
            {item.icon && <item.icon className="mr-2 h-4 w-4 text-muted-foreground" />}
            {item.label}
          </span>
          {isSubMenuOpen ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </button>
        {isSubMenuOpen && (
          <div className={`pb-1 border-l border-border ml-2`}>
            {item.subLinks.map((subItem) => (
              <MobileMenuItem
                key={subItem.href}
                item={subItem}
                isActive={isActive}
                onLinkClick={onLinkClick}
                level={level + 1}
              />
            ))}
          </div>
        )}
      </div>
    );
  } else {
    return (
      <Link
        to={item.href}
        className={`block py-2 text-base font-medium transition-colors ${
          isActive(item.href)
            ? "text-primary bg-primary/10"
            : "text-muted-foreground hover:text-foreground hover:bg-muted"
        }`}
        style={{ paddingLeft: `${paddingLeft}px` }}
        onClick={onLinkClick}
      >
        <span className="flex items-center">
          {item.icon && <item.icon className="mr-2 h-4 w-4 text-muted-foreground" />}
          {item.label}
        </span>
      </Link>
    );
  }
};

export default MobileMenuItem;