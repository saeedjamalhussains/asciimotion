import type { SVGProps } from 'react';
import { IconMcp, type IconName } from './IconMcp';

type IconProps = SVGProps<SVGSVGElement>;

function createIcon(name: IconName) {
  return function Icon(props: IconProps) {
    return <IconMcp {...props} name={name} />;
  };
}

export const PlayIcon = createIcon('play');
export const PauseIcon = createIcon('pause');
export const RestartIcon = createIcon('play-from-start');
export const VolumeIcon = createIcon('volume');
export const MuteIcon = createIcon('volume-off');
export const UploadIcon = createIcon('upload');
export const DownloadIcon = createIcon('download');
export const ChevronDownIcon = createIcon('chevron-down');
export const ChevronUpIcon = createIcon('chevron-up');
export const CheckIcon = createIcon('check');
export const AlertIcon = createIcon('alert');
export const LoopIcon = createIcon('repeat');
export const RestoreIcon = createIcon('undo');
export const PlusIcon = createIcon('plus');
export const MinusIcon = createIcon('minus');
export const ExpandIcon = createIcon('expand');
export const CopyIcon = createIcon('copy');
export const CloseIcon = createIcon('close');
export const FilmIcon = createIcon('film');
export const ScissorsIcon = createIcon('scissors');
export const CaseSensitiveIcon = createIcon('case-sensitive');
export const TypeIcon = createIcon('type');
export const SunIcon = createIcon('sun');
export const PaletteIcon = createIcon('palette');
export const CropIcon = createIcon('crop');
export const SparklesIcon = createIcon('sparkles');
