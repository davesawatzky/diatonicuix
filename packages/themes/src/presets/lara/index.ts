import type { Preset } from '@diatonicuix/themes/types';
import type { LaraBaseDesignTokens } from './base/index.d';

import accordion from '@diatonicuix/themes/lara/accordion';
import autocomplete from '@diatonicuix/themes/lara/autocomplete';
import avatar from '@diatonicuix/themes/lara/avatar';
import badge from '@diatonicuix/themes/lara/badge';
import base from '@diatonicuix/themes/lara/base';
import blockui from '@diatonicuix/themes/lara/blockui';
import breadcrumb from '@diatonicuix/themes/lara/breadcrumb';
import button from '@diatonicuix/themes/lara/button';
import card from '@diatonicuix/themes/lara/card';
import carousel from '@diatonicuix/themes/lara/carousel';
import cascadeselect from '@diatonicuix/themes/lara/cascadeselect';
import checkbox from '@diatonicuix/themes/lara/checkbox';
import chip from '@diatonicuix/themes/lara/chip';
import colorpicker from '@diatonicuix/themes/lara/colorpicker';
import confirmdialog from '@diatonicuix/themes/lara/confirmdialog';
import confirmpopup from '@diatonicuix/themes/lara/confirmpopup';
import contextmenu from '@diatonicuix/themes/lara/contextmenu';
import datatable from '@diatonicuix/themes/lara/datatable';
import dataview from '@diatonicuix/themes/lara/dataview';
import datepicker from '@diatonicuix/themes/lara/datepicker';
import dialog from '@diatonicuix/themes/lara/dialog';
import divider from '@diatonicuix/themes/lara/divider';
import dock from '@diatonicuix/themes/lara/dock';
import drawer from '@diatonicuix/themes/lara/drawer';
import editor from '@diatonicuix/themes/lara/editor';
import fieldset from '@diatonicuix/themes/lara/fieldset';
import fileupload from '@diatonicuix/themes/lara/fileupload';
import floatlabel from '@diatonicuix/themes/lara/floatlabel';
import galleria from '@diatonicuix/themes/lara/galleria';
import iconfield from '@diatonicuix/themes/lara/iconfield';
import iftalabel from '@diatonicuix/themes/lara/iftalabel';
import image from '@diatonicuix/themes/lara/image';
import imagecompare from '@diatonicuix/themes/lara/imagecompare';
import inlinemessage from '@diatonicuix/themes/lara/inlinemessage';
import inplace from '@diatonicuix/themes/lara/inplace';
import inputchips from '@diatonicuix/themes/lara/inputchips';
import inputgroup from '@diatonicuix/themes/lara/inputgroup';
import inputnumber from '@diatonicuix/themes/lara/inputnumber';
import inputotp from '@diatonicuix/themes/lara/inputotp';
import inputtext from '@diatonicuix/themes/lara/inputtext';
import knob from '@diatonicuix/themes/lara/knob';
import listbox from '@diatonicuix/themes/lara/listbox';
import megamenu from '@diatonicuix/themes/lara/megamenu';
import menu from '@diatonicuix/themes/lara/menu';
import menubar from '@diatonicuix/themes/lara/menubar';
import message from '@diatonicuix/themes/lara/message';
import metergroup from '@diatonicuix/themes/lara/metergroup';
import multiselect from '@diatonicuix/themes/lara/multiselect';
import orderlist from '@diatonicuix/themes/lara/orderlist';
import organizationchart from '@diatonicuix/themes/lara/organizationchart';
import overlaybadge from '@diatonicuix/themes/lara/overlaybadge';
import paginator from '@diatonicuix/themes/lara/paginator';
import panel from '@diatonicuix/themes/lara/panel';
import panelmenu from '@diatonicuix/themes/lara/panelmenu';
import password from '@diatonicuix/themes/lara/password';
import picklist from '@diatonicuix/themes/lara/picklist';
import popover from '@diatonicuix/themes/lara/popover';
import progressbar from '@diatonicuix/themes/lara/progressbar';
import progressspinner from '@diatonicuix/themes/lara/progressspinner';
import radiobutton from '@diatonicuix/themes/lara/radiobutton';
import rating from '@diatonicuix/themes/lara/rating';
import ripple from '@diatonicuix/themes/lara/ripple';
import scrollpanel from '@diatonicuix/themes/lara/scrollpanel';
import select from '@diatonicuix/themes/lara/select';
import selectbutton from '@diatonicuix/themes/lara/selectbutton';
import skeleton from '@diatonicuix/themes/lara/skeleton';
import slider from '@diatonicuix/themes/lara/slider';
import speeddial from '@diatonicuix/themes/lara/speeddial';
import splitbutton from '@diatonicuix/themes/lara/splitbutton';
import splitter from '@diatonicuix/themes/lara/splitter';
import stepper from '@diatonicuix/themes/lara/stepper';
import steps from '@diatonicuix/themes/lara/steps';
import tabmenu from '@diatonicuix/themes/lara/tabmenu';
import tabs from '@diatonicuix/themes/lara/tabs';
import tabview from '@diatonicuix/themes/lara/tabview';
import tag from '@diatonicuix/themes/lara/tag';
import terminal from '@diatonicuix/themes/lara/terminal';
import textarea from '@diatonicuix/themes/lara/textarea';
import tieredmenu from '@diatonicuix/themes/lara/tieredmenu';
import timeline from '@diatonicuix/themes/lara/timeline';
import toast from '@diatonicuix/themes/lara/toast';
import togglebutton from '@diatonicuix/themes/lara/togglebutton';
import toggleswitch from '@diatonicuix/themes/lara/toggleswitch';
import toolbar from '@diatonicuix/themes/lara/toolbar';
import tooltip from '@diatonicuix/themes/lara/tooltip';
import tree from '@diatonicuix/themes/lara/tree';
import treeselect from '@diatonicuix/themes/lara/treeselect';
import treetable from '@diatonicuix/themes/lara/treetable';
import virtualscroller from '@diatonicuix/themes/lara/virtualscroller';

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
} satisfies Preset<LaraBaseDesignTokens>;
