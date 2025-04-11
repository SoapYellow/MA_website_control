import Fishbone from './Chairs/fishbone.jpg';
import GroupLecture from './Chairs/group_tables.jpg';
import Horseshoe from './Chairs/horseshoe.jpg';
import FrontalLecture from './Chairs/pair_tables.jpg';

import DefaultClassroom from './Classroom/default_class.jpg';
import LabRoom from './Classroom/labroom.jpg';
import SimpleRoom from './Classroom/wooden_class.jpg';

import BeamerFront from './Front/beamer.jpg';
import BigBlackboard from './Front/bigblackboard.jpg';
import BigBlackboardSimple from './Front/bigblackboard_simple.jpg';
import LabFront from './Front/labfront.jpg';
import WhiteboardFront from './Front/whiteboard.jpg';
import SimpleFront from './Front/wooden_front.jpg';

import PlasteredCourt from './Outdoors/plastered_court.jpg';
import CourtWithTrees from './Outdoors/tree_court.jpg';

export const ClassroomImages = { DefaultClassroom, LabRoom, SimpleRoom };

/*send value : display value*/
export const ClassroomLabels = {
    DefaultClassroom: 'Default Class',
    LabRoom: 'Lab Room',
    SimpleRoom: 'Wood Floor Class',
};

export const ChairImages = { Fishbone, GroupLecture, Horseshoe, FrontalLecture };

/*send value : display value*/
export const ChairLabels = {
    Fishbone: 'Fishbone Desks',
    GroupLecture: 'Desk Groups',
    Horseshoe: 'Horseshoe Setup',
    FrontalLecture: 'Pair Tables',
};

export const FrontImages = { BeamerFront, BigBlackboard, BigBlackboardSimple, LabFront, WhiteboardFront, SimpleFront };

/*send value : display value*/
export const FrontLabels = {
    BeamerFront: 'Beamer',
    BigBlackboard: 'Big Blackboard',
    BigBlackboardSimple: 'Big Blackboard Simple',
    LabFront: 'LabFront',
    WhiteboardFront: 'Whiteboard',
    SimpleFront: 'Simple Front',
};

export const OutdoorsImages = { PlasteredCourt, CourtWithTrees };

/*send value : display value*/
export const OutdoorsLabels = {
    PlasteredCourt: 'Plastered Court',
    CourtWithTrees: 'Meadow',
};