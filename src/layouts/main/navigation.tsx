'use client';

import type { MainNavItem } from './data';

import { useState, useEffect, useRef } from 'react';
import { varAlpha } from 'minimal-shared/utils';

import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import Link from '@mui/material/Link';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';

import { paths } from 'src/routes/paths';
import { usePathname } from 'src/routes/hooks';
import { RouterLink } from 'src/routes/components';

import { Logo } from 'src/components/logo';
import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

type NavigationProps = {
  items: MainNavItem[];
  onNavigate?: () => void;
  orientation?: 'horizontal' | 'vertical';
};

type MobileNavigationProps = {
  items: MainNavItem[];
  open: boolean;
  onClose: () => void;
};

export function MainNavigation({
  items,
  onNavigate,
  orientation = 'horizontal',
}: NavigationProps) {
  const pathname = usePathname();
  const [hasMounted, setHasMounted] = useState(false);
  const [menuAnchor, setMenuAnchor] = useState<HTMLElement | null>(null);
  const [openMenuTitle, setOpenMenuTitle] = useState<string | null>(null);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const menuCloseTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearMenuCloseTimeout = () => {
    if (menuCloseTimeout.current) {
      clearTimeout(menuCloseTimeout.current);
      menuCloseTimeout.current = null;
    }
  };

  const openMenu = (title: string, anchor: HTMLElement) => {
    clearMenuCloseTimeout();
    setOpenMenuTitle(title);
    setMenuAnchor(anchor);
  };

  const closeMenu = () => {
    clearMenuCloseTimeout();
    setOpenMenuTitle(null);
    setMenuAnchor(null);
  };

  const scheduleMenuClose = () => {
    clearMenuCloseTimeout();
    menuCloseTimeout.current = setTimeout(() => {
      setOpenMenuTitle(null);
      setMenuAnchor(null);
      menuCloseTimeout.current = null;
    }, 250);
  };

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(
    () => () => {
      if (menuCloseTimeout.current) clearTimeout(menuCloseTimeout.current);
    },
    []
  );

  useEffect(() => {
    if (!menuAnchor) return undefined;

    const closeMenuOnScroll = () => {
      if (menuCloseTimeout.current) clearTimeout(menuCloseTimeout.current);
      menuCloseTimeout.current = null;
      setOpenMenuTitle(null);
      setMenuAnchor(null);
    };

    window.addEventListener('scroll', closeMenuOnScroll, true);

    return () => window.removeEventListener('scroll', closeMenuOnScroll, true);
  }, [menuAnchor]);

  const links = items.map((item) => {
    const isActive = Boolean(
      hasMounted &&
        (pathname === item.path ||
          (item.path !== paths.home && pathname.startsWith(`${item.path}/`)) ||
          item.children?.some(
            (child) =>
              pathname === child.path ||
              (child.path !== paths.home && pathname.startsWith(`${child.path}/`))
          ))
    );

    if (item.children?.length) {
      const isOpen =
        orientation === 'horizontal'
          ? Boolean(menuAnchor) && openMenuTitle === item.title
          : expandedItem === item.title;

      return (
        <Box key={item.title} sx={{ position: 'relative' }}>
          <Button
            aria-expanded={isOpen}
            aria-haspopup={orientation === 'horizontal' ? 'menu' : undefined}
            onClick={(event) => {
              if (orientation === 'horizontal') {
                openMenu(item.title, event.currentTarget);
              } else {
                setExpandedItem(isOpen ? null : item.title);
              }
            }}
            onMouseEnter={
              orientation === 'horizontal'
                ? (event) => openMenu(item.title, event.currentTarget)
                : undefined
            }
            onMouseLeave={orientation === 'horizontal' ? scheduleMenuClose : undefined}
            endIcon={
              <Iconify
                width={16}
                icon={
                  orientation === 'vertical' && isOpen
                    ? 'eva:arrow-ios-upward-fill'
                    : 'eva:arrow-ios-downward-fill'
                }
              />
            }
            sx={(theme) => ({
              px: orientation === 'horizontal' ? 1.25 : 0,
              py: orientation === 'horizontal' ? 0.75 : 1,
              minWidth: 'auto',
              width: orientation === 'vertical' ? '100%' : undefined,
              justifyContent: orientation === 'vertical' ? 'space-between' : 'center',
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: '0.01em',
              textTransform: 'none',
              color: theme.vars.palette.primary.main,
              ...(orientation === 'horizontal' && {
                display: 'inline-flex',
                gap: 0.5,
                '& .MuiButton-endIcon': { marginLeft: 0 },
              }),
            })}
          >
            {item.title}
          </Button>

          {orientation === 'horizontal' ? (
            <Menu
              anchorEl={menuAnchor}
              open={isOpen}
              onClose={closeMenu}
              disableScrollLock
              slotProps={{
                root: {
                  sx: { pointerEvents: 'none' },
                },
                backdrop: {
                  sx: { pointerEvents: 'none' },
                },
                paper: {
                  sx: { pointerEvents: 'auto' },
                  onMouseEnter: clearMenuCloseTimeout,
                  onMouseLeave: scheduleMenuClose,
                },
              }}
            >
              {item.children.map((child) => (
                <MenuItem
                  key={child.path}
                  component={RouterLink}
                  href={child.path}
                  onClick={() => {
                    closeMenu();
                    onNavigate?.();
                  }}
                  sx={(theme) => ({
                    color: theme.vars.palette.primary.main,
                    '&:hover, &.Mui-focusVisible': {
                      color: theme.vars.palette.primary.main,
                    },
                  })}
                >
                  {child.title}
                </MenuItem>
              ))}
            </Menu>
          ) : (
            <Collapse in={isOpen} timeout="auto" unmountOnExit>
              <Stack spacing={0.25} sx={{ pl: 2, pb: 0.5 }}>
                {item.children.map((child) => (
                  <Link
                    key={child.path}
                    href={child.path}
                    component={RouterLink}
                    color="inherit"
                    underline="none"
                    onClick={onNavigate}
                    sx={{
                      py: 1,
                      fontSize: 14,
                      fontWeight: 600,
                      color: 'primary.main',
                      '&:hover': { color: 'primary.dark' },
                    }}
                  >
                    {child.title}
                  </Link>
                ))}
              </Stack>
            </Collapse>
          )}
        </Box>
      );
    }

    return (
      <Link
        key={item.path}
        href={item.path}
        component={RouterLink}
        color="inherit"
        underline="none"
        onClick={onNavigate}
        sx={(theme) => ({
          px: orientation === 'horizontal' ? 1.25 : 0,
          py: orientation === 'horizontal' ? 0.75 : 1,
          fontSize: 15,
          fontWeight: 600,
          letterSpacing: '0.01em',
          color:
            orientation === 'horizontal'
              ? theme.vars.palette.primary.main
              : theme.vars.palette.primary.main,
          transition: theme.transitions.create(['color']),
          ...(orientation === 'horizontal' && {
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 0.75,
            '&::before': {
              content: '""',
              position: 'absolute',
              left: 0,
              top: '50%',
              width: 6,
              height: 6,
              borderRadius: '50%',
              backgroundColor: varAlpha(theme.vars.palette.grey['500Channel'], 0.55),
              opacity: isActive ? 1 : 0,
              transform: isActive ? 'translateY(-50%) scale(1)' : 'translateY(-50%) scale(0)',
              transition: theme.transitions.create(['opacity', 'transform'], {
                duration: theme.transitions.duration.shorter,
              }),
              ...(isActive && {
                backgroundColor: theme.vars.palette.primary.main,
              }),
            },
            '&:hover': {
              '&::before': {
                opacity: 1,
                transform: 'translateY(-50%) scale(1)',
              },
            },
          }),
          ...(orientation === 'vertical' && {
            '&:hover': {
              color: theme.vars.palette.primary.dark,
            },
          }),
        })}
      >
        {item.title}
      </Link>
    );
  });

  if (orientation === 'vertical') {
    return <Stack spacing={0.5}>{links}</Stack>;
  }

  return (
    <Stack direction="row" spacing={2} alignItems="center">
      {links}
    </Stack>
  );
}

export function MainMobileNavigation({ items, open, onClose }: MobileNavigationProps) {
  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 320,
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: 'rgba(255, 255, 255, 0.94)',
          backdropFilter: 'blur(18px) saturate(180%)',
          WebkitBackdropFilter: 'blur(18px) saturate(180%)',
        },
      }}
    >
      <Stack sx={{ height: '100%' }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            pt: 3,
            pb: 2,
            pl: 2.5,
            pr: 2,
          }}
        >
          <Logo isSingle={false} sx={{ width: 126, height: 40 }} />

          <IconButton onClick={onClose} aria-label="Close navigation">
            <Iconify icon="mingcute:close-line" />
          </IconButton>
        </Box>

        <Divider />

        <Box
          sx={{
            px: 2.5,
            py: 2,
            display: 'flex',
            flex: '1 1 auto',
            flexDirection: 'column',
          }}
        >
          <MainNavigation items={items} orientation="vertical" onNavigate={onClose} />
        </Box>

        <Box
          sx={{
            py: 3,
            px: 2.5,
          }}
        >
          <Button
            fullWidth
            variant="contained"
            component={RouterLink}
            href={paths.product.root}
            onClick={onClose}
            sx={{
              backgroundColor: 'primary.main',
              color: 'common.white',
              '&:hover': {
                backgroundColor: 'primary.dark',
                color: 'common.white',
              },
            }}
          >
            Order Now
          </Button>
        </Box>
      </Stack>
    </Drawer>
  );
}
