// The Film Sunset logo, drawn shape for shape from the brand's own original (2026-12-26), so it is sharp at any size.
const size = { width: 615, height: 305 } as const;

/** Navy and orange, as given: for bright scenes. */
export const brandLogo = { src: "/images/brand/film-sunset-logo.svg", ...size } as const;

/** The same logo for dark scenes: its letters and lines in cream, the orange sun and its people unchanged. */
export const brandLogoNight = { src: "/images/brand/film-sunset-logo-night.svg", ...size } as const;

/** The night logo for the opening screen: its sun rises once inside the arch, behind the people (the movement is in the file itself). */
export const brandLogoSunrise = { src: "/images/brand/film-sunset-logo-sunrise.svg", ...size } as const;
