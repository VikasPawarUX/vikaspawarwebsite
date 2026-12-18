// Play order. Each level is one broken object, or a related set repaired together.
import consoleLevel from './console.js';
import cassetteLevel from './cassette.js';
import rcLevel from './rc.js';
import robotLevel from './robot.js?v=auto-orient';
import cameraLevel from './camera.js?v=photo-reveal';
import hairdryerLevel from './hairdryer.js';
import recordLevel from './record.js?v=cover-outline';
import radioLevel from './radio.js?v=auto-orient';
import clockLevel from './clock.js?v=auto-orient';
import musicboxLevel from './musicbox.js';
import phoneLevel from './phone.js';
import sewingLevel from './sewing.js';
import arcadeLevel from './arcade.js?v=auto-orient';
import fanLevel from './fan.js';
import boomboxLevel from './boombox.js';
import projectorLevel from './projector.js';
import vcrLevel from './vcr.js';
import televisionLevel from './television.js?v=auto-orient';
import computerLevel from './computer.js?v=soft-peripheral-shadows';
import typewriterLevel from './typewriter.js';
import letterLevel from './letter.js';

export const LEVELS = [consoleLevel, cassetteLevel, rcLevel, robotLevel, cameraLevel, hairdryerLevel, recordLevel, radioLevel, clockLevel, musicboxLevel, phoneLevel, sewingLevel, arcadeLevel, fanLevel, boomboxLevel, vcrLevel, televisionLevel, projectorLevel, computerLevel, typewriterLevel, letterLevel];
// the ending: an envelope that comes to the bench once every object above is repaired (see main.js)
