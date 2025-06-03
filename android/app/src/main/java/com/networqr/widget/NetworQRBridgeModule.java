package com.networqr.widget;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class NetworQRBridgeModule extends ReactContextBaseJavaModule {
    public NetworQRBridgeModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "NetworQRBridge";
    }

    @ReactMethod
    public void setNetworQRProfile(String url, String name, String photoUrl) {
        Context context = getReactApplicationContext();
        NetworQRWidgetProvider.saveNetworQRProfile(context, url, name, photoUrl);
        // Trigger widget update
        AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(context);
        ComponentName widget = new ComponentName(context, NetworQRWidgetProvider.class);
        int[] ids = appWidgetManager.getAppWidgetIds(widget);
        for (int id : ids) {
            NetworQRWidgetProvider.updateAppWidget(context, appWidgetManager, id);
        }
    }
} 