# @mertgulcann/rn-ui

Cross-platform React Native UI kit. First component: **ConfirmationModal** (iOS-like alert UI on Android, native `Alert` on iOS).

## Install

```bash
npm install @mertgulcann/rn-ui
```

Peer dependencies (required):

- `react`, `react-native`
- `react-native-reanimated`
- `react-native-worklets`

Optional:

- `expo-blur` — use `@mertgulcann/rn-ui/expo` backdrop
- `expo-haptics` — wire via `onSelectionHaptic`
- `react-native-unistyles` — use `@mertgulcann/rn-ui/unistyles` bridge

## Quick start

```tsx
import {
  RnUiProvider,
  useConfirmationModal,
} from "@mertgulcann/rn-ui";

function Screen() {
  const confirmation = useConfirmationModal();

  return (
    <>
      <Button
        onPress={() =>
          confirmation.show({
            title: "Delete?",
            message: "This cannot be undone.",
            buttons: [
              { label: "Cancel", role: "cancel", onPress: () => {} },
              {
                label: "Delete",
                role: "destructive",
                onPress: () => {},
              },
            ],
          })
        }
      />
      {confirmation.modal}
    </>
  );
}

export function App() {
  return (
    <RnUiProvider>
      <Screen />
    </RnUiProvider>
  );
}
```

## Unistyles (e.g. Pepapp)

```tsx
import { UnistylesThemeBridge } from "@mertgulcann/rn-ui/unistyles";
import { useUnistyles } from "react-native-unistyles";
import * as AccessibleHaptics from "@/pepolution/haptics/accessible-haptics";
import { ExpoBlurBackdrop } from "@mertgulcann/rn-ui/expo";

const { theme } = useUnistyles();

<UnistylesThemeBridge
  unistylesTheme={theme}
  onSelectionHaptic={() => AccessibleHaptics.selectionAsync()}
  renderBackdrop={() => <ExpoBlurBackdrop intensity={25} fallbackOpacity={0.35} />}
>
  {children}
</UnistylesThemeBridge>
```

## Local development (file: link)

```json
{
  "dependencies": {
    "@mertgulcann/rn-ui": "file:../rn-ui"
  }
}
```

## License

MIT
