package com.networqr.widget;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.net.Uri;
import android.os.StrictMode;
import android.widget.RemoteViews;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.WriterException;
import com.journeyapps.barcodescanner.BarcodeEncoder;

import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;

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

        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.widget_networqr);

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

        // Set up a click intent to open LinkedIn (for Profile button)
        Intent profileIntent = new Intent(Intent.ACTION_VIEW, Uri.parse(linkedinUrl));
        PendingIntent profilePendingIntent = PendingIntent.getActivity(context, 1, profileIntent, PendingIntent.FLAG_IMMUTABLE);
        views.setOnClickPendingIntent(R.id.btn_profile, profilePendingIntent);

        // Set up a click intent to open a QR scanner app (for Scan button)
        Intent scanIntent = new Intent("com.google.zxing.client.android.SCAN");
        PendingIntent scanPendingIntent = PendingIntent.getActivity(context, 2, scanIntent, PendingIntent.FLAG_IMMUTABLE);
        views.setOnClickPendingIntent(R.id.btn_scan, scanPendingIntent);

        // Optionally, keep the widget container click to open LinkedIn as well
        views.setOnClickPendingIntent(R.id.widget_container, profilePendingIntent);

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
} 