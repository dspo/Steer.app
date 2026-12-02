import { platform, Text, token, View } from "nsh";
import type { TextStyle, ViewStyle } from "nsh";
import { Glyph } from "./ui";

/**
 * The app's menu look, ported from nsh's own gallery (`examples/nsh-gallery-ui/
 * look/menu.tsx`): `nsh/base` draws no surface, so the menu's `popupStyle`
 * carries it (the popup's own box, which its submenus inherit), and these parts
 * draw the rows — 26 points tall, a highlight under the pointer and under the
 * keyboard alike, a group title and a separator. The items sit directly in the
 * menu's own scroll: wrapping them in a second `Scroll` shadows their hit areas
 * on macOS, so the rows paint but hear no presses.
 *
 * Every menu in the app is built from these parts — the picker, the effort
 * chip, the behaviour chips — so the rows and spacing never drift apart.
 */

const pointer = platform.desktop;

/** A row's height, corners and type: compact with a pointer, a finger's on a
 * touch screen. */
export const menuItemSize = pointer
  ? { height: 26, radius: 6, font: 12, note: 10.5, icon: 12 }
  : { height: 46, radius: 10, font: 15, note: 13, icon: 18 };

/** A row's inset from the panel's sides. */
const inset = 8;

/** A row under the pointer or the keyboard: the theme's neutral `accent`. */
export function menuHighlight(): ViewStyle {
  return { backgroundColor: token("accent") };
}


/** A row's box: 26 points tall, 8 apart, 8 in from the panel's sides. */
export function menuItemLook(options?: { style?: ViewStyle }) {
  return {
    style: {
      flexDirection: "row" as const,
      alignItems: "center" as const,
      gap: 8,
      height: menuItemSize.height,
      paddingHorizontal: inset,
      borderRadius: menuItemSize.radius,
      ...options?.style,
    },
    hoverStyle: menuHighlight(),
    focusStyle: menuHighlight(),
    activeStyle: { backgroundColor: token("accent"), opacity: 0.85 },
    disabledStyle: { opacity: 0.35 } as ViewStyle,
  };
}

/** A row's label: one line, taking the row's free width. */
export function menuItemLabel(options?: { danger?: boolean }): TextStyle {
  return {
    numberOfLines: 1,
    flexGrow: 1,
    flexShrink: 0,
    fontSize: menuItemSize.font,
    color: options?.danger ? token("destructive") : token("foreground"),
  };
}

/** A row's note at its trailing edge: one line, faint. */
export function menuItemNote(): TextStyle {
  return { numberOfLines: 1, flexShrink: 0, fontSize: menuItemSize.note, color: token("faint") };
}

/** A group's title in a menu: nothing to press. */
export function MenuLabel(props: { text: string }) {
  return (
    <Text
      style={{
        fontSize: menuItemSize.note,
        fontWeight: "600",
        color: token("faint"),
        paddingHorizontal: inset,
        paddingTop: 6,
        paddingBottom: 2,
      }}
    >
      {props.text}
    </Text>
  );
}

/** A line between groups: a hairline in the theme's line color. */
export function menuSeparator(): ViewStyle {
  return {
    height: 1,
    marginTop: 4,
    marginBottom: 5,
    marginHorizontal: 4,
    backgroundColor: token("line"),
  };
}

/** The row that opens a submenu (a `Submenu`'s `trigger`): a label, an
 * optional note, and a faint chevron at its end. */
export function SubmenuRow(props: { label: string; note?: string; testID?: string }) {
  const look = menuItemLook();
  return (
    <View
      testID={props.testID}
      accessibilityLabel={[props.label, props.note].filter(Boolean).join(" · ")}
      hoverStyle={look.hoverStyle}
      focusStyle={look.focusStyle}
      activeStyle={look.activeStyle}
      style={look.style}
    >
      <Text style={menuItemLabel()}>{props.label}</Text>
      <If when={!!props.note}>
        <Text style={menuItemNote()}>{props.note ?? ""}</Text>
      </If>
      <Glyph name="chevron-right" size={9} tint={token("faint")} />
    </View>
  );
}

/** The row a touch screen's sheet shows above a submenu's items to go back. */
export function SubmenuBack(props: { label: string }) {
  const look = menuItemLook();
  return (
    <View hoverStyle={look.hoverStyle} activeStyle={look.activeStyle} style={look.style}>
      <Glyph name="chevron-right" size={11} tint={token("brand")} />
      <Text style={{ ...menuItemLabel(), color: token("brand") }}>{props.label}</Text>
    </View>
  );
}

