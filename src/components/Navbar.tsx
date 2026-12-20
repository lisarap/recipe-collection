
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import AuthPrompt from "./AuthPrompt";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const { currentUser, signOut } = useAuthStore();

  const [navbarHidden, setNavbarHidden] = useState(false);
  const [kitchenOpen, setKitchenOpen] = useState(false);
  const [promptPage, setPromptPage] = useState<
    "myRecipes" | "savedRecipes" | null
  >(null);

  const headerRef = useRef<HTMLElement>(null);
  const kitchenRef = useRef<HTMLDivElement>(null);
  const kitchenButton = useRef<HTMLButtonElement>(null);

  const kitchenActive =
    location.pathname === "/myRecipes" ||
    location.pathname === "/savedRecipes";

  useEffect(() => {
    const hideDistance = 600;

    function getPageScroll() {
      const scrollLimit = Math.max(
        0,
        document.documentElement.scrollHeight -
          document.documentElement.clientHeight
      );

      return Math.max(0, Math.min(window.scrollY, scrollLimit));
    }

    let previousScrollY = getPageScroll();
    let downwardDistance = 0;

    setNavbarHidden(false);

    function handlePageScroll() {
      const currentScrollY = getPageScroll();

      if (
        currentScrollY === 0 ||
        currentScrollY < previousScrollY ||
        headerRef.current?.querySelector(".navbar :focus-visible")
      ) {
        downwardDistance = 0;
        setNavbarHidden(false);
      } else if (currentScrollY > previousScrollY) {
        downwardDistance += currentScrollY - previousScrollY;

        if (
          downwardDistance >= hideDistance &&
          currentScrollY >= (headerRef.current?.offsetHeight ?? 0)
        ) {
          setNavbarHidden(true);
          setKitchenOpen(false);
        }
      }

      previousScrollY = currentScrollY;
    }

    window.addEventListener("scroll", handlePageScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handlePageScroll);
    };
  }, [location.key]);

  useEffect(() => {
    if (!kitchenOpen) return;

    function closeOutside(event: PointerEvent) {
      if (
        kitchenRef.current &&
        !kitchenRef.current.contains(event.target as Node)
      ) {
        setKitchenOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOutside);

    return () => {
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [kitchenOpen]);

  function checkGuestAccess(
    event: MouseEvent<HTMLAnchorElement>,
    page: "myRecipes" | "savedRecipes"
  ) {
    setKitchenOpen(false);

    if (!currentUser) {
      event.preventDefault();
      setPromptPage(page);
    }
  }

  function leaveAccount() {
    setKitchenOpen(false);
    signOut();
    navigate("/");
  }

  return (
    <header
      ref={headerRef}
      className={`header${navbarHidden ? " navbar-hidden" : ""}`}
    >
      <nav
        className="navbar"
        aria-label="Good Food navigation"
        onFocus={(event) => {
          if (event.target.matches(":focus-visible")) {
            setNavbarHidden(false);
          }
        }}
      >
        <div className="nav-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <div
            className="kitchen-menu"
            ref={kitchenRef}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") {
                setKitchenOpen(true);
              }
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") {
                setKitchenOpen(false);
              }
            }}
            onBlur={(event) => {
              if (
                !event.currentTarget.contains(
                  event.relatedTarget as Node | null
                )
              ) {
                setKitchenOpen(false);
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape" && kitchenOpen) {
                event.preventDefault();
                setKitchenOpen(false);
                kitchenButton.current?.focus();
              }
            }}
          >
            <button
              ref={kitchenButton}
              type="button"
              className={`kitchen-toggle ${kitchenActive ? "kitchen-active" : ""}`}
              aria-expanded={kitchenOpen}
              aria-controls="kitchen-dropdown"
              onClick={() => setKitchenOpen((open) => !open)}
            >
              Kitchen
              <span className="kitchen-arrow-icon" aria-hidden="true">
                ▾
              </span>
            </button>

            {kitchenOpen && (
              <div className="kitchen-dropdown" id="kitchen-dropdown">
                <NavLink
                  to="/myRecipes"
                  onClick={(event) =>
                    checkGuestAccess(event, "myRecipes")
                  }
                >
                  My Recipes
                </NavLink>

                <NavLink
                  to="/savedRecipes"
                  onClick={(event) =>
                    checkGuestAccess(event, "savedRecipes")
                  }
                >
                  Saved Recipes
                </NavLink>
              </div>
            )}
          </div>

          <NavLink to="/recipes">
            All Recipes
          </NavLink>

          {currentUser ? (
            <>
              <span className="nav-user">
                Hi, {currentUser}
              </span>

              <button
                type="button"
                className="logout-btn"
                onClick={leaveAccount}
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login">
              Login
            </NavLink>
          )}
        </div>
      </nav>

      <AuthPrompt
        isOpen={promptPage !== null}
        promptType={promptPage ?? "myRecipes"}
        returnTo={
          promptPage === "savedRecipes"
            ? "/savedRecipes"
            : "/myRecipes"
        }
        onClose={() => setPromptPage(null)}
      />
    </header>
  );
}

export default Navbar;
