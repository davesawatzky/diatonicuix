import type { Preset } from '@diatonicuix/themes/types';
import type { AuraBaseDesignTokens } from './base/index.d';

import accordion from '@diatonicuix/themes/aura/accordion';
import autocomplete from '@diatonicuix/themes/aura/autocomplete';
import avatar from '@diatonicuix/themes/aura/avatar';
import badge from '@diatonicuix/themes/aura/badge';
import base from '@diatonicuix/themes/aura/base';
import blockui from '@diatonicuix/themes/aura/blockui';
import breadcrumb from '@diatonicuix/themes/aura/breadcrumb';
import button from '@diatonicuix/themes/aura/button';
import card from '@diatonicuix/themes/aura/card';
import carousel from '@diatonicuix/themes/aura/carousel';
import cascadeselect from '@diatonicuix/themes/aura/cascadeselect';
import checkbox from '@diatonicuix/themes/aura/checkbox';
import chip from '@diatonicuix/themes/aura/chip';
import colorpicker from '@diatonicuix/themes/aura/colorpicker';
import confirmdialog from '@diatonicuix/themes/aura/confirmdialog';
import confirmpopup from '@diatonicuix/themes/aura/confirmpopup';
import contextmenu from '@diatonicuix/themes/aura/contextmenu';
import css from '@diatonicuix/themes/aura/css';
import datatable from '@diatonicuix/themes/aura/datatable';
import dataview from '@diatonicuix/themes/aura/dataview';
import datepicker from '@diatonicuix/themes/aura/datepicker';
import dialog from '@diatonicuix/themes/aura/dialog';
import divider from '@diatonicuix/themes/aura/divider';
import dock from '@diatonicuix/themes/aura/dock';
import drawer from '@diatonicuix/themes/aura/drawer';
import editor from '@diatonicuix/themes/aura/editor';
import fieldset from '@diatonicuix/themes/aura/fieldset';
import fileupload from '@diatonicuix/themes/aura/fileupload';
import floatlabel from '@diatonicuix/themes/aura/floatlabel';
import galleria from '@diatonicuix/themes/aura/galleria';
import iconfield from '@diatonicuix/themes/aura/iconfield';
import iftalabel from '@diatonicuix/themes/aura/iftalabel';
import image from '@diatonicuix/themes/aura/image';
import imagecompare from '@diatonicuix/themes/aura/imagecompare';
import inlinemessage from '@diatonicuix/themes/aura/inlinemessage';
import inplace from '@diatonicuix/themes/aura/inplace';
import inputchips from '@diatonicuix/themes/aura/inputchips';
import inputgroup from '@diatonicuix/themes/aura/inputgroup';
import inputnumber from '@diatonicuix/themes/aura/inputnumber';
import inputotp from '@diatonicuix/themes/aura/inputotp';
import inputtext from '@diatonicuix/themes/aura/inputtext';
import knob from '@diatonicuix/themes/aura/knob';
import listbox from '@diatonicuix/themes/aura/listbox';
import megamenu from '@diatonicuix/themes/aura/megamenu';
import menu from '@diatonicuix/themes/aura/menu';
import menubar from '@diatonicuix/themes/aura/menubar';
import message from '@diatonicuix/themes/aura/message';
import metergroup from '@diatonicuix/themes/aura/metergroup';
import multiselect from '@diatonicuix/themes/aura/multiselect';
import orderlist from '@diatonicuix/themes/aura/orderlist';
import organizationchart from '@diatonicuix/themes/aura/organizationchart';
import overlaybadge from '@diatonicuix/themes/aura/overlaybadge';
import paginator from '@diatonicuix/themes/aura/paginator';
import panel from '@diatonicuix/themes/aura/panel';
import panelmenu from '@diatonicuix/themes/aura/panelmenu';
import password from '@diatonicuix/themes/aura/password';
import picklist from '@diatonicuix/themes/aura/picklist';
import popover from '@diatonicuix/themes/aura/popover';
import progressbar from '@diatonicuix/themes/aura/progressbar';
import progressspinner from '@diatonicuix/themes/aura/progressspinner';
import radiobutton from '@diatonicuix/themes/aura/radiobutton';
import rating from '@diatonicuix/themes/aura/rating';
import ripple from '@diatonicuix/themes/aura/ripple';
import scrollpanel from '@diatonicuix/themes/aura/scrollpanel';
import select from '@diatonicuix/themes/aura/select';
import selectbutton from '@diatonicuix/themes/aura/selectbutton';
import skeleton from '@diatonicuix/themes/aura/skeleton';
import slider from '@diatonicuix/themes/aura/slider';
import speeddial from '@diatonicuix/themes/aura/speeddial';
import splitbutton from '@diatonicuix/themes/aura/splitbutton';
import splitter from '@diatonicuix/themes/aura/splitter';
import stepper from '@diatonicuix/themes/aura/stepper';
import steps from '@diatonicuix/themes/aura/steps';
import tabmenu from '@diatonicuix/themes/aura/tabmenu';
import tabs from '@diatonicuix/themes/aura/tabs';
import tabview from '@diatonicuix/themes/aura/tabview';
import tag from '@diatonicuix/themes/aura/tag';
import terminal from '@diatonicuix/themes/aura/terminal';
import textarea from '@diatonicuix/themes/aura/textarea';
import tieredmenu from '@diatonicuix/themes/aura/tieredmenu';
import timeline from '@diatonicuix/themes/aura/timeline';
import toast from '@diatonicuix/themes/aura/toast';
import togglebutton from '@diatonicuix/themes/aura/togglebutton';
import toggleswitch from '@diatonicuix/themes/aura/toggleswitch';
import toolbar from '@diatonicuix/themes/aura/toolbar';
import tooltip from '@diatonicuix/themes/aura/tooltip';
import tree from '@diatonicuix/themes/aura/tree';
import treeselect from '@diatonicuix/themes/aura/treeselect';
import treetable from '@diatonicuix/themes/aura/treetable';
import virtualscroller from '@diatonicuix/themes/aura/virtualscroller';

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
        card,
        carousel,
        cascadeselect,
        checkbox,
        chip,
        colorpicker,
        confirmdialog,
        confirmpopup,
        contextmenu,
        datatable,
        dataview,
        datepicker,
        dialog,
        divider,
        dock,
        drawer,
        editor,
        fieldset,
        fileupload,
        floatlabel,
        galleria,
        iconfield,
        iftalabel,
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
        paginator,
        panel,
        panelmenu,
        password,
        picklist,
        popover,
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
        splitbutton,
        splitter,
        stepper,
        steps,
        tabmenu,
        tabs,
        tabview,
        tag,
        terminal,
        textarea,
        tieredmenu,
        timeline,
        toast,
        togglebutton,
        toggleswitch,
        toolbar,
        tooltip,
        tree,
        treeselect,
        treetable,
        virtualscroller
    },
    css
} satisfies Preset<AuraBaseDesignTokens>;
