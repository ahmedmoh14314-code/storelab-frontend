import { Center, Loader } from '@mantine/core';

export default function LoadingState({ fullScreen = false }) {
  return (
    <Center h={fullScreen ? '100vh' : 320}>
      <Loader />
    </Center>
  );
}
