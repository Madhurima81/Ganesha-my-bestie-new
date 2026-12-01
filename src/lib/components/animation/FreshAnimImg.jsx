import useFreshAnimSrc from '../../hooks/useFreshAnimSrc';

/**
 * <img> that restarts a play-once animated webp each time it mounts (see useFreshAnimSrc).
 * Drop-in for <img src={...}> wherever a symbol / success animation can be shown more than once.
 * Non-animated sources render exactly like a normal <img>.
 */
export default function FreshAnimImg({ src, alt = '', ...rest }) {
  const fresh = useFreshAnimSrc(src);
  return <img src={fresh} alt={alt} {...rest} />;
}
