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

        // Make the widget container clickable to open LinkedIn
        Intent containerIntent = new Intent(Intent.ACTION_VIEW, Uri.parse(linkedinUrl));
        PendingIntent containerPendingIntent = PendingIntent.getActivity(context, 0, containerIntent, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
        views.setOnClickPendingIntent(R.id.widget_container, containerPendingIntent);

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