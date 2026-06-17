# Fixing Style Conflicts Between Tailwind CSS and Ant Design

## Introduction

When using Tailwind CSS and Ant Design together, you may encounter style conflicts. This guide provides solutions to resolve these conflicts.

## Solutions

### 1. Disable Tailwind's Preflight

Tailwind's Preflight can override Ant Design's styles. You can disable it by adding the following to your `tailwind.config.js` file:

```javascript
module.exports = {
  corePlugins: {
    preflight: false,
  },
};
```

### 2. Use Ant Design's StyleProvider

Ant Design provides a `StyleProvider` component that can help manage the CSS layers and prevent conflicts. You can wrap your application with this provider:

```javascript
import { StyleProvider } from '@ant-design/cssinjs';

function App() {
  return (
    <StyleProvider layer>
      <YourApp />
    </StyleProvider>
  );
}
```

### 3. Adjust CSS Layer Order

Tailwind CSS v4 introduces a new way to manage CSS layers. You can adjust the order of the layers to ensure Ant Design's styles are applied after Tailwind's:

```css
@layer base, components, utilities, antd;
```

### 4. Use `!important`

As a last resort, you can use the `!important` keyword to ensure Tailwind's styles override Ant Design's. However, this should be used sparingly.

### 5. Customize Ant Design's Theme

Ant Design allows you to customize its theme to match your Tailwind CSS styles. You can use the `ConfigProvider` component to customize the theme:

```javascript
import { ConfigProvider } from 'antd';

function App() {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#3b82f6', // Tailwind's blue-500
        },
      }}
    >
      <YourApp />
    </ConfigProvider>
  );
}
```

## Conclusion

By following these solutions, you can resolve style conflicts between Tailwind CSS and Ant Design and ensure your application looks as expected.