import { memo, ReactNode } from 'react';
import { Button as TamaguiButton, ButtonProps as TamaguiButtonProps } from 'tamagui';

type IButtonProps = TamaguiButtonProps & {
  children: ReactNode;
};

export const Button = memo(
  ({
    width,
    height = '$fit',
    px = '$size.x2',
    py = '$size.x1_5',
    bg = '$colors.lampYellow',
    borderWidth = 0,
    borderColor = undefined,
    pressStyle,
    children,
    ...props
  }: IButtonProps) => {
    const flexWidth = width === undefined && props.flex != null ? '100%' : width;
    return (
      <TamaguiButton
        width={flexWidth}
        height={height}
        px={px}
        py={py}
        bg={bg}
        borderWidth={borderWidth}
        borderColor={borderColor}
        pressStyle={{
          bg,
          opacity: 0.8,
          scale: 0.98,
          borderWidth,
          borderColor,
          ...pressStyle,
        }}
        {...props}>
        {children}
      </TamaguiButton>
    );
  },
);
