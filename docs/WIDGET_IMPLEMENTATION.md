# Android Widget Implementation Guide

This document outlines how to implement the Android home screen widget functionality for the LinkedIn QR Widget app.

## Overview

The Android widget will display the user's LinkedIn QR code on the home screen and allow tapping to open the LinkedIn profile.

## Implementation Approach

### Option 1: Expo Development Build + Native Module

1. **Create Expo Development Build**
2. **Implement Native Android Widget**
3. **Bridge Communication**

### Option 2: React Native CLI (Ejected)

1. **Eject from Expo**
2. **Native Android Development**
3. **Direct Implementation**

## Native Android Widget Components

### 1. Widget Provider (`LinkedInQRWidgetProvider.java`)

```java
public class LinkedInQRWidgetProvider extends AppWidgetProvider {
    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        // Update widget with QR code
        for (int appWidgetId : appWidgetIds) {
            updateWidget(context, appWidgetManager, appWidgetId);
        }
    }

    private void updateWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        // Get QR code from shared preferences
        String linkedinUrl = getLinkedInUrl(context);
        Bitmap qrBitmap = generateQRCode(linkedinUrl);

        // Update widget UI
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_layout);
        views.setImageViewBitmap(R.id.qr_image, qrBitmap);

        // Set click intent
        Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(linkedinUrl));
        PendingIntent pendingIntent = PendingIntent.getActivity(context, 0, intent, 0);
        views.setOnClickPendingIntent(R.id.widget_container, pendingIntent);

        appWidgetManager.updateAppWidget(appWidgetId, views);
    }
}
```

### 2. Widget Layout (`res/layout/widget_layout.xml`)

```xml
<?xml version="1.0" encoding="utf-8"?>
<LinearLayout xmlns:android="http://schemas.android.com/apk/res/android"
    android:id="@+id/widget_container"
    android:layout_width="match_parent"
    android:layout_height="match_parent"
    android:orientation="vertical"
    android:padding="8dp"
    android:background="@drawable/widget_background">

    <ImageView
        android:id="@+id/qr_image"
        android:layout_width="match_parent"
        android:layout_height="match_parent"
        android:scaleType="fitCenter"
        android:contentDescription="LinkedIn QR Code" />

    <TextView
        android:id="@+id/username_text"
        android:layout_width="match_parent"
        android:layout_height="wrap_content"
        android:textAlignment="center"
        android:textSize="12sp"
        android:textColor="#0077B5"
        android:text="@username" />

</LinearLayout>
```

### 3. Widget Info (`res/xml/widget_info.xml`)

```xml
<?xml version="1.0" encoding="utf-8"?>
<appwidget-provider xmlns:android="http://schemas.android.com/apk/res/android"
    android:minWidth="110dp"
    android:minHeight="110dp"
    android:updatePeriodMillis="86400000"
    android:previewImage="@drawable/widget_preview"
    android:initialLayout="@layout/widget_layout"
    android:resizeMode="horizontal|vertical"
    android:widgetCategory="home_screen" />
```

### 4. Manifest Declaration (`AndroidManifest.xml`)

```xml
<receiver android:name=".LinkedInQRWidgetProvider"
    android:exported="true">
    <intent-filter>
        <action android:name="android.appwidget.action.APPWIDGET_UPDATE" />
    </intent-filter>
    <meta-data android:name="android.appwidget.provider"
        android:resource="@xml/widget_info" />
</receiver>
```

## Bridge to React Native

### 1. Native Module (`LinkedInQRModule.java`)

```java
@ReactModule(name = LinkedInQRModule.NAME)
public class LinkedInQRModule extends ReactContextBaseJavaModule {
    public static final String NAME = "LinkedInQRModule";

    public LinkedInQRModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return NAME;
    }

    @ReactMethod
    public void updateWidget(String linkedinUrl, String username) {
        // Save data to shared preferences
        SharedPreferences prefs = getReactApplicationContext()
            .getSharedPreferences("linkedin_qr", Context.MODE_PRIVATE);
        prefs.edit()
            .putString("linkedin_url", linkedinUrl)
            .putString("username", username)
            .apply();

        // Trigger widget update
        Context context = getReactApplicationContext();
        AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(context);
        ComponentName provider = new ComponentName(context, LinkedInQRWidgetProvider.class);
        int[] appWidgetIds = appWidgetManager.getAppWidgetIds(provider);

        Intent intent = new Intent(context, LinkedInQRWidgetProvider.class);
        intent.setAction(AppWidgetManager.ACTION_APPWIDGET_UPDATE);
        intent.putExtra(AppWidgetManager.EXTRA_APPWIDGET_IDS, appWidgetIds);
        context.sendBroadcast(intent);
    }
}
```

### 2. React Native Integration

```typescript
// utils/widgetService.ts
import { NativeModules } from "react-native"

const { LinkedInQRModule } = NativeModules

export class WidgetService {
  static async updateWidget(
    linkedinUrl: string,
    username: string
  ): Promise<void> {
    if (LinkedInQRModule) {
      try {
        await LinkedInQRModule.updateWidget(linkedinUrl, username)
        console.log("Widget updated successfully")
      } catch (error) {
        console.error("Error updating widget:", error)
        throw error
      }
    } else {
      throw new Error("Widget module not available")
    }
  }

  static isWidgetSupported(): boolean {
    return !!LinkedInQRModule
  }
}
```

## QR Code Generation for Widget

### Native QR Generation

```java
public class QRCodeGenerator {
    public static Bitmap generateQRCode(String text, int size) {
        try {
            QRCodeWriter writer = new QRCodeWriter();
            BitMatrix bitMatrix = writer.encode(text, BarcodeFormat.QR_CODE, size, size);

            int width = bitMatrix.getWidth();
            int height = bitMatrix.getHeight();
            Bitmap bitmap = Bitmap.createBitmap(width, height, Bitmap.Config.RGB_565);

            for (int x = 0; x < width; x++) {
                for (int y = 0; y < height; y++) {
                    bitmap.setPixel(x, y, bitMatrix.get(x, y) ? Color.BLACK : Color.WHITE);
                }
            }

            return bitmap;
        } catch (WriterException e) {
            e.printStackTrace();
            return null;
        }
    }
}
```

## Implementation Steps

### Phase 1: Setup Development Build

1. Configure Expo Development Build
2. Add native dependencies
3. Create basic widget structure

### Phase 2: Widget Implementation

1. Implement widget provider
2. Create widget layouts
3. Add manifest entries

### Phase 3: Bridge Integration

1. Create native module
2. Implement React Native bridge
3. Update app to use widget service

### Phase 4: Testing & Refinement

1. Test widget functionality
2. Handle edge cases
3. Optimize performance

## Dependencies

```json
{
  "zxing-android-embedded": "^4.3.0",
  "expo-dev-client": "latest"
}
```

## Build Configuration

### `expo-plugins` (if using Expo)

```json
{
  "expo": {
    "plugins": [
      [
        "expo-dev-client",
        {
          "android": {
            "includeNativeModules": ["LinkedInQRModule"]
          }
        }
      ]
    ]
  }
}
```

## Testing

1. **Widget Preview**: Test widget appearance in widget picker
2. **Functionality**: Verify QR code display and tap actions
3. **Updates**: Ensure widget updates when profile changes
4. **Performance**: Check widget loading and memory usage

## Future Enhancements

1. **Widget Sizes**: Support multiple widget sizes
2. **Themes**: Dark/light theme support
3. **Customization**: Allow users to customize widget appearance
4. **Analytics**: Track widget usage and interactions

---

**Note**: This implementation requires native Android development and cannot be done entirely within Expo managed workflow. Consider using Expo Development Build or ejecting to React Native CLI.
