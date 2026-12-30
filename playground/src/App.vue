<template>
  <ConfigProvider>
    <ThemeProvider>
      <ChartConfigProvider>
        <div class="flex-(~ wrap center) gap-6 h-screen">
          <RouterView />
        </div>
      </ChartConfigProvider>
    </ThemeProvider>
  </ConfigProvider>
</template>
