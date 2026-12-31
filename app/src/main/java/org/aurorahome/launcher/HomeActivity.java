package org.aurorahome.launcher;

import android.app.Activity;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.provider.Settings;
import android.view.Gravity;
import android.view.View;
import android.view.WindowManager;
import android.widget.GridLayout;
import android.widget.HorizontalScrollView;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;

public final class HomeActivity extends Activity {
    private static final int BG = Color.rgb(9, 13, 22);
    private static final int TEXT = Color.rgb(245, 247, 252);
    private static final int MUTED = Color.rgb(169, 180, 201);
    private static final int CARD = Color.rgb(24, 32, 47);
    private final Handler handler = new Handler(Looper.getMainLooper());
    private TextView clock;
    private LinearLayout appGrid;
    private final Runnable clockTick = new Runnable() {
        @Override public void run() {
            if (clock != null) {
                clock.setText(new SimpleDateFormat("EEE, MMM d   ·   h:mm a", Locale.getDefault()).format(new Date()));
                handler.postDelayed(this, 30_000L);
            }
        }
    };

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setFlags(WindowManager.LayoutParams.FLAG_FULLSCREEN, WindowManager.LayoutParams.FLAG_FULLSCREEN);
        getWindow().setNavigationBarColor(BG);
        buildScreen();
    }

    @Override protected void onResume() {
        super.onResume();
        populateApps();
        handler.removeCallbacks(clockTick);
        clockTick.run();
    }

    @Override protected void onPause() {
        handler.removeCallbacks(clockTick);
        super.onPause();
    }

    private void buildScreen() {
        ScrollView scroll = new ScrollView(this);
        scroll.setFillViewport(true);
        scroll.setBackgroundColor(BG);
        LinearLayout page = new LinearLayout(this);
        page.setOrientation(LinearLayout.VERTICAL);
        page.setPadding(dp(34), dp(22), dp(34), dp(30));
        scroll.addView(page);

        LinearLayout top = new LinearLayout(this);
        top.setGravity(Gravity.CENTER_VERTICAL);
        TextView brand = text("AURORA", 15, TEXT, true);
        brand.setLetterSpacing(.18f);
        top.addView(brand, new LinearLayout.LayoutParams(0, dp(42), 1));
        clock = text("", 13, MUTED, false);
        top.addView(clock);
        page.addView(top);

        LinearLayout hero = new LinearLayout(this);
        hero.setOrientation(LinearLayout.VERTICAL);
        hero.setGravity(Gravity.BOTTOM | Gravity.START);
        hero.setPadding(dp(26), dp(23), dp(26), dp(24));
        hero.setBackground(gradient(new int[]{Color.rgb(31, 57, 94), Color.rgb(42, 41, 84), Color.rgb(23, 31, 49)}, dp(24)));
        LinearLayout.LayoutParams heroParams = new LinearLayout.LayoutParams(-1, dp(214));
        heroParams.topMargin = dp(12);
        page.addView(hero, heroParams);

        TextView eyebrow = text("YOUR HOME, REIMAGINED", 11, Color.rgb(190, 211, 255), true);
        eyebrow.setLetterSpacing(.16f);
        hero.addView(eyebrow);
        TextView title = text("Everything you love,\none click away.", 27, TEXT, true);
        title.setLineSpacing(dp(1), 1f);
        LinearLayout.LayoutParams titleParams = new LinearLayout.LayoutParams(-1, -2);
        titleParams.topMargin = dp(8);
        hero.addView(title, titleParams);
        TextView subtitle = text("A quieter place to start watching.", 13, MUTED, false);
        LinearLayout.LayoutParams subParams = new LinearLayout.LayoutParams(-1, -2);
        subParams.topMargin = dp(7);
        hero.addView(subtitle, subParams);

        TextView appsHeading = text("Your apps", 20, TEXT, true);
        LinearLayout.LayoutParams headingParams = new LinearLayout.LayoutParams(-1, -2);
        headingParams.topMargin = dp(24);
        headingParams.bottomMargin = dp(11);
        page.addView(appsHeading, headingParams);

        appGrid = new LinearLayout(this);
        appGrid.setOrientation(LinearLayout.VERTICAL);
        page.addView(appGrid, new LinearLayout.LayoutParams(-1, -2));

        TextView footer = text("Move with the arrows   ·   Select with OK", 11, MUTED, false);
        LinearLayout.LayoutParams footerParams = new LinearLayout.LayoutParams(-1, -2);
        footerParams.topMargin = dp(18);
        page.addView(footer, footerParams);
        setContentView(scroll);
    }

    private void populateApps() {
        if (appGrid == null) return;
        appGrid.removeAllViews();
        List<ResolveInfo> apps = findApps();
        int columns = getResources().getConfiguration().orientation == 1 ? 2 : 5;
        int width = getResources().getDisplayMetrics().widthPixels;
        if (width < dp(700)) columns = Math.min(columns, 3);
        int rows = (apps.size() + columns - 1) / columns;
        for (int row = 0; row < rows; row++) {
            LinearLayout line = new LinearLayout(this);
            line.setOrientation(LinearLayout.HORIZONTAL);
            for (int col = 0; col < columns; col++) {
                int index = row * columns + col;
                if (index < apps.size()) line.addView(appTile(apps.get(index)), new LinearLayout.LayoutParams(0, dp(108), 1));
                else line.addView(new View(this), new LinearLayout.LayoutParams(0, dp(108), 1));
            }
            appGrid.addView(line);
        }
        if (apps.isEmpty()) {
            TextView empty = text("No launchable apps found yet.", 14, MUTED, false);
            appGrid.addView(empty);
        }
        LinearLayout actions = new LinearLayout(this);
        actions.setOrientation(LinearLayout.HORIZONTAL);
        actions.setGravity(Gravity.START);
        TextView settings = actionTile("⚙   Settings");
        settings.setOnClickListener(v -> openSettings());
        actions.addView(settings);
        appGrid.addView(actions);
    }

    private List<ResolveInfo> findApps() {
        PackageManager pm = getPackageManager();
        List<ResolveInfo> results = new ArrayList<>();
        Set<String> seen = new HashSet<>();
        addActivities(pm, results, seen, Intent.CATEGORY_LEANBACK_LAUNCHER);
        addActivities(pm, results, seen, Intent.CATEGORY_LAUNCHER);
        Collections.sort(results, (a, b) -> label(a).compareToIgnoreCase(label(b)));
        return results;
    }

    private void addActivities(PackageManager pm, List<ResolveInfo> results, Set<String> seen, String category) {
        Intent query = new Intent(Intent.ACTION_MAIN).addCategory(category);
        for (ResolveInfo info : pm.queryIntentActivities(query, 0)) {
            if (info.activityInfo == null || getPackageName().equals(info.activityInfo.packageName)) continue;
            if (seen.add(info.activityInfo.packageName)) results.add(info);
        }
    }

    private String label(ResolveInfo info) {
        CharSequence name = info.loadLabel(getPackageManager());
        return name == null ? info.activityInfo.packageName : name.toString();
    }

    private View appTile(ResolveInfo info) {
        LinearLayout tile = new LinearLayout(this);
        tile.setOrientation(LinearLayout.VERTICAL);
        tile.setGravity(Gravity.CENTER);
        tile.setFocusable(true);
        tile.setClickable(true);
        tile.setContentDescription(label(info));
        tile.setPadding(dp(7), dp(8), dp(7), dp(7));
        tile.setBackground(cardBackground(false));
        ImageView icon = new ImageView(this);
        icon.setImageDrawable(info.loadIcon(getPackageManager()));
        icon.setScaleType(ImageView.ScaleType.FIT_CENTER);
        tile.addView(icon, new LinearLayout.LayoutParams(dp(47), dp(47)));
        TextView name = text(label(info), 12, TEXT, false);
        name.setGravity(Gravity.CENTER);
        name.setSingleLine(true);
        name.setEllipsize(android.text.TextUtils.TruncateAt.END);
        LinearLayout.LayoutParams nameParams = new LinearLayout.LayoutParams(-1, -2);
        nameParams.topMargin = dp(7);
        tile.addView(name, nameParams);
        tile.setOnFocusChangeListener((v, focused) -> {
            v.setBackground(cardBackground(focused));
            v.animate().scaleX(focused ? 1.055f : 1f).scaleY(focused ? 1.055f : 1f).setDuration(130).start();
        });
        tile.setOnClickListener(v -> launch(info));
        return tile;
    }

    private TextView actionTile(String label) {
        TextView tile = text(label, 13, TEXT, true);
        tile.setFocusable(true);
        tile.setClickable(true);
        tile.setGravity(Gravity.CENTER);
        tile.setPadding(dp(18), dp(12), dp(18), dp(12));
        tile.setBackground(cardBackground(false));
        tile.setOnFocusChangeListener((v, focused) -> v.setBackground(cardBackground(focused)));
        return tile;
    }

    private void launch(ResolveInfo info) {
        if (info.activityInfo == null) return;
        Intent launch = new Intent(Intent.ACTION_MAIN);
        launch.setComponent(new ComponentName(info.activityInfo.packageName, info.activityInfo.name));
        launch.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        try { startActivity(launch); } catch (Exception ignored) { }
    }

    private void openSettings() {
        try { startActivity(new Intent(Settings.ACTION_SETTINGS)); } catch (Exception ignored) { }
    }

    private TextView text(String value, int size, int color, boolean medium) {
        TextView view = new TextView(this);
        view.setText(value);
        view.setTextColor(color);
        view.setTextSize(size);
        view.setTypeface(Typeface.create(medium ? "sans-serif-medium" : "sans-serif", Typeface.NORMAL));
        return view;
    }

    private GradientDrawable gradient(int[] colors, int radius) {
        GradientDrawable drawable = new GradientDrawable(GradientDrawable.Orientation.TL_BR, colors);
        drawable.setCornerRadius(radius);
        return drawable;
    }

    private GradientDrawable cardBackground(boolean focused) {
        GradientDrawable drawable = new GradientDrawable();
        drawable.setColor(focused ? Color.rgb(44, 58, 83) : CARD);
        drawable.setCornerRadius(dp(15));
        drawable.setStroke(dp(focused ? 2 : 1), focused ? Color.rgb(174, 202, 255) : Color.rgb(39, 49, 68));
        return drawable;
    }

    private int dp(int value) { return Math.round(value * getResources().getDisplayMetrics().density); }
}
