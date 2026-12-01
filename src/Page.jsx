import {Theme} from '@astryxdesign/core/theme';
import {themes, defaultThemeSlug} from '../astryx-themes';
import App from './App';

export default function Page() {
  return (
    <Theme theme={themes[defaultThemeSlug]}>
      <App />
    </Theme>
  );
}
