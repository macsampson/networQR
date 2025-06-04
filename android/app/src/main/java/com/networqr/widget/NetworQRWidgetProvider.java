package com.networqr.widget;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.os.Bundle;
import android.view.View;
import android.widget.RemoteViews;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.WriterException;
import com.journeyapps.barcodescanner.BarcodeEncoder;

public class NetworQRWidgetProvider extends AppWidgetProvider {
    private static final String PREFS_NAME = "NetworQRWidgetPrefs";
    private static final String KEY_LINKEDIN_URL = "linkedin_url";
    private static final String KEY_PROFILE_NAME = "profile_name";
    private static final String KEY_PROFILE_PHOTO = "profile_photo";
    private static final String DEFAULT_URL = "https://linkedin.com";

    @Override
    public void onUpdate(Context context, AppWidgetManager appWidgetManager, int[] appWidgetIds) {
        for (int appWidgetId : appWidgetIds) {
            updateAppWidget(context, appWidgetManager, appWidgetId);
        }
    }

    public static void updateAppWidget(Context context, AppWidgetManager appWidgetManager, int appWidgetId) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        String linkedinUrl = prefs.getString(KEY_LINKEDIN_URL, DEFAULT_URL);

        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_layout);

        // Generate QR code bitmap
        try {
            BarcodeEncoder barcodeEncoder = new BarcodeEncoder();
            Bitmap bitmap = barcodeEncoder.encodeBitmap(linkedinUrl, BarcodeFormat.QR_CODE, 400, 400);
            views.setImageViewBitmap(R.id.qr_image, bitmap);
        } catch (WriterException e) {
            e.printStackTrace();
            // fallback: show app icon
            views.setImageViewResource(R.id.qr_image, R.mipmap.networqr);
        }

        // Add button: Open LinkedIn
        Intent linkedinIntent = new Intent(Intent.ACTION_VIEW, android.net.Uri.parse(linkedinUrl));
        // Experiment: Add flags to try to force LinkedIn to always open the profile
        linkedinIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
        PendingIntent linkedinPendingIntent = PendingIntent.getActivity(context, 1, linkedinIntent, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        views.setOnClickPendingIntent(R.id.btn_linkedin, linkedinPendingIntent);

        // Add button: Scan QR (launch QrScannerActivity, which launches in-app QR scanner)
        Intent scanIntent = new Intent(context, QrScannerActivity.class);
        PendingIntent scanPendingIntent = PendingIntent.getActivity(context, 2, scanIntent, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        views.setOnClickPendingIntent(R.id.btn_scan_qr, scanPendingIntent);

        // Hide button text if widget is initially small
        AppWidgetManager mgr = AppWidgetManager.getInstance(context);
        Bundle options = mgr.getAppWidgetOptions(appWidgetId);
        int minWidth = options != null ? options.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 0) : 0;
        if (minWidth < 180) {
            views.setViewVisibility(R.id.text_profile, View.GONE);
            views.setViewVisibility(R.id.text_scan, View.GONE);
        } else {
            views.setViewVisibility(R.id.text_profile, View.VISIBLE);
            views.setViewVisibility(R.id.text_scan, View.VISIBLE);
        }

        // Open NetworQR app when main widget area is clicked
        Intent launchAppIntent = new Intent(context, MainActivity.class);
        PendingIntent launchAppPendingIntent = PendingIntent.getActivity(
            context, 0, launchAppIntent, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT
        );
        views.setOnClickPendingIntent(R.id.widget_container, launchAppPendingIntent);

        appWidgetManager.updateAppWidget(appWidgetId, views);
    }

    // Helper to update the LinkedIn URL, name, and photo in SharedPreferences
    public static void saveNetworQRProfile(Context context, String url, String name, String photoUrl) {
        SharedPreferences prefs = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE);
        prefs.edit()
            .putString(KEY_LINKEDIN_URL, url)
            .putString(KEY_PROFILE_NAME, name)
            .putString(KEY_PROFILE_PHOTO, photoUrl)
            .apply();
    }

    @Override
    public void onAppWidgetOptionsChanged(Context context, AppWidgetManager appWidgetManager, int appWidgetId, Bundle newOptions) {
        super.onAppWidgetOptionsChanged(context, appWidgetManager, appWidgetId, newOptions);
        int minWidth = newOptions.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH);
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_layout);
        if (minWidth < 180) {
            views.setViewVisibility(R.id.text_profile, View.GONE);
            views.setViewVisibility(R.id.text_scan, View.GONE);
        } else {
            views.setViewVisibility(R.id.text_profile, View.VISIBLE);
            views.setViewVisibility(R.id.text_scan, View.VISIBLE);
        }
        appWidgetManager.updateAppWidget(appWidgetId, views);
    }
} 