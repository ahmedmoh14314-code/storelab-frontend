import { Center, Image } from '@mantine/core';
import { IconPhoto } from '@tabler/icons-react';

// Product/category image with a neutral placeholder when no image is known.
export default function ProductImage({ src, alt, iconSize = 40, style, ...props }) {
  if (!src) {
    return (
      <Center bg="gray.1" c="gray.5" style={{ width: '100%', height: '100%', ...style }} {...props}>
        <IconPhoto size={iconSize} stroke={1.3} />
      </Center>
    );
  }
  return <Image src={src} alt={alt} style={style} {...props} />;
}
