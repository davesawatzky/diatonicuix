import type { Preset } from '@diatonicuix/themes/types';
import type { NoraBaseDesignTokens } from './base/index.d';

import accordion from '@diatonicuix/themes/nora/accordion';
import autocomplete from '@diatonicuix/themes/nora/autocomplete';
import avatar from '@diatonicuix/themes/nora/avatar';
import badge from '@diatonicuix/themes/nora/badge';
import base from '@diatonicuix/themes/nora/base';
import blockui from '@diatonicuix/themes/nora/blockui';
import breadcrumb from '@diatonicuix/themes/nora/breadcrumb';
import button from '@diatonicuix/themes/nora/button';
import card from '@diatonicuix/themes/nora/card';
import carousel from '@diatonicuix/themes/nora/carousel';
import cascadeselect from '@diatonicuix/themes/nora/cascadeselect';
import checkbox from '@diatonicuix/themes/nora/checkbox';
import chip from '@diatonicuix/themes/nora/chip';
import colorpicker from '@diatonicuix/themes/nora/colorpicker';
import confirmdialog from '@diatonicuix/themes/nora/confirmdialog';
import confirmpopup from '@diatonicuix/themes/nora/confirmpopup';
import contextmenu from '@diatonicuix/themes/nora/contextmenu';
import datatable from '@diatonicuix/themes/nora/datatable';
import dataview from '@diatonicuix/themes/nora/dataview';
import datepicker from '@diatonicuix/themes/nora/datepicker';
import dialog from '@diatonicuix/themes/nora/dialog';
import divider from '@diatonicuix/themes/nora/divider';
import dock from '@diatonicuix/themes/nora/dock';
import drawer from '@diatonicuix/themes/nora/drawer';
import editor from '@diatonicuix/themes/nora/editor';
import fieldset from '@diatonicuix/themes/nora/fieldset';
import fileupload from '@diatonicuix/themes/nora/fileupload';
import floatlabel from '@diatonicuix/themes/nora/floatlabel';
import galleria from '@diatonicuix/themes/nora/galleria';
import iconfield from '@diatonicuix/themes/nora/iconfield';
import iftalabel from '@diatonicuix/themes/nora/iftalabel';
import image from '@diatonicuix/themes/nora/image';
import imagecompare from '@diatonicuix/themes/nora/imagecompare';
import inlinemessage from '@diatonicuix/themes/nora/inlinemessage';
import inplace from '@diatonicuix/themes/nora/inplace';
import inputchips from '@diatonicuix/themes/nora/inputchips';
import inputgroup from '@diatonicuix/themes/nora/inputgroup';
import inputnumber from '@diatonicuix/themes/nora/inputnumber';
import inputotp from '@diatonicuix/themes/nora/inputotp';
import inputtext from '@diatonicuix/themes/nora/inputtext';
import knob from '@diatonicuix/themes/nora/knob';
import listbox from '@diatonicuix/themes/nora/listbox';
import megamenu from '@diatonicuix/themes/nora/megamenu';
import menu from '@diatonicuix/themes/nora/menu';
import menubar from '@diatonicuix/themes/nora/menubar';
import message from '@diatonicuix/themes/nora/message';
import metergroup from '@diatonicuix/themes/nora/metergroup';
import multiselect from '@diatonicuix/themes/nora/multiselect';
import orderlist from '@diatonicuix/themes/nora/orderlist';
import organizationchart from '@diatonicuix/themes/nora/organizationchart';
import overlaybadge from '@diatonicuix/themes/nora/overlaybadge';
import paginator from '@diatonicuix/themes/nora/paginator';
import panel from '@diatonicuix/themes/nora/panel';
import panelmenu from '@diatonicuix/themes/nora/panelmenu';
import password from '@diatonicuix/themes/nora/password';
import picklist from '@diatonicuix/themes/nora/picklist';
import popover from '@diatonicuix/themes/nora/popover';
import progressbar from '@diatonicuix/themes/nora/progressbar';
import progressspinner from '@diatonicuix/themes/nora/progressspinner';
import radiobutton from '@diatonicuix/themes/nora/radiobutton';
import rating from '@diatonicuix/themes/nora/rating';
import ripple from '@diatonicuix/themes/nora/ripple';
import scrollpanel from '@diatonicuix/themes/nora/scrollpanel';
import select from '@diatonicuix/themes/nora/select';
import selectbutton from '@diatonicuix/themes/nora/selectbutton';
import skeleton from '@diatonicuix/themes/nora/skeleton';
import slider from '@diatonicuix/themes/nora/slider';
import speeddial from '@diatonicuix/themes/nora/speeddial';
import splitbutton from '@diatonicuix/themes/nora/splitbutton';
import splitter from '@diatonicuix/themes/nora/splitter';
import stepper from '@diatonicuix/themes/nora/stepper';
import steps from '@diatonicuix/themes/nora/steps';
import tabmenu from '@diatonicuix/themes/nora/tabmenu';
import tabs from '@diatonicuix/themes/nora/tabs';
import tabview from '@diatonicuix/themes/nora/tabview';
import tag from '@diatonicuix/themes/nora/tag';
import terminal from '@diatonicuix/themes/nora/terminal';
import textarea from '@diatonicuix/themes/nora/textarea';
import tieredmenu from '@diatonicuix/themes/nora/tieredmenu';
import timeline from '@diatonicuix/themes/nora/timeline';
import toast from '@diatonicuix/themes/nora/toast';
import togglebutton from '@diatonicuix/themes/nora/togglebutton';
import toggleswitch from '@diatonicuix/themes/nora/toggleswitch';
import toolbar from '@diatonicuix/themes/nora/toolbar';
import tooltip from '@diatonicuix/themes/nora/tooltip';
import tree from '@diatonicuix/themes/nora/tree';
import treeselect from '@diatonicuix/themes/nora/treeselect';
import treetable from '@diatonicuix/themes/nora/treetable';
import virtualscroller from '@diatonicuix/themes/nora/virtualscroller';

export default {
    ...base,
    components: {
        accordion,
        autocomplete,
        avatar,
        badge,
        blockui,
        breadcrumb,
        button,
        datepicker,
        card,
        carousel,
        cascadeselect,
        checkbox,
        chip,
        colorpicker,
        confirmdialog,
        confirmpopup,
        contextmenu,
        dataview,
        datatable,
        dialog,
        divider,
        dock,
        drawer,
        editor,
        fieldset,
        fileupload,
        iftalabel,
        floatlabel,
        galleria,
        iconfield,
        image,
        imagecompare,
        inlinemessage,
        inplace,
        inputchips,
        inputgroup,
        inputnumber,
        inputotp,
        inputtext,
        knob,
        listbox,
        megamenu,
        menu,
        menubar,
        message,
        metergroup,
        multiselect,
        orderlist,
        organizationchart,
        overlaybadge,
        popover,
        paginator,
        password,
        panel,
        panelmenu,
        picklist,
        progressbar,
        progressspinner,
        radiobutton,
        rating,
        ripple,
        scrollpanel,
        select,
        selectbutton,
        skeleton,
        slider,
        speeddial,
        splitter,
        splitbutton,
        stepper,
        steps,
        tabmenu,
        tabs,
        tabview,
        textarea,
        tieredmenu,
        tag,
        terminal,
        timeline,
        togglebutton,
        toggleswitch,
        tree,
        treeselect,
        treetable,
        toast,
        toolbar,
        tooltip,
        virtualscroller
    }
} satisfies Preset<NoraBaseDesignTokens>;
