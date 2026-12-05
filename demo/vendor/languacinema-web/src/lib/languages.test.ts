// Learning content gets its own language and direction, independent of the interface locale.
import { describe, expect, it } from 'vitest';
import { contentProps } from './languages';

describe('contentProps', () => {
  it('Arabic content is right-to-left, English and German left-to-right', () => {
    expect(contentProps('ar')).toEqual({ lang: 'ar', dir: 'rtl' });
    expect(contentProps('en')).toMatchObject({ lang: 'en', dir: 'ltr' });
    expect(contentProps('de')).toMatchObject({ dir: 'ltr' });
  });
  it('a regional code keeps its base language; unknown content is "auto", never assumed', () => {
    expect(contentProps('ar-SA').dir).toBe('rtl');
    expect(contentProps(null)).toEqual({ dir: 'auto' });
    expect(contentProps(undefined)).toEqual({ dir: 'auto' });
  });
});
