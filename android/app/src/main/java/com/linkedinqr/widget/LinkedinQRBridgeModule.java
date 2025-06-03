package com.linkedinqr.widget;

import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Context;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;

public class LinkedinQRBridgeModule extends ReactContextBaseJavaModule {
    public LinkedinQRBridgeModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    @Override
    public String getName() {
        return "LinkedinQRBridge";
    }

    @ReactMethod
    public void setLinkedinUrl(String url) {
        Context context = getReactApplicationContext();
        LinkedinQRWidgetProvider.saveLinkedinUrl(context, url);
        // Trigger widget update
        AppWidgetManager appWidgetManager = AppWidgetManager.getInstance(context);
        ComponentName widget = new ComponentName(context, LinkedinQRWidgetProvider.class);
        int[] ids = appWidgetManager.getAppWidgetIds(widget);
        for (int id : ids) {
            LinkedinQRWidgetProvider.updateAppWidget(context, appWidgetManager, id);
        }
    }
} 