import type { Preset } from '@diatonicuix/themes/types';
import type { MaterialBaseDesignTokens } from './base/index.d';

import accordion from '@diatonicuix/themes/material/accordion';
import autocomplete from '@diatonicuix/themes/material/autocomplete';
import avatar from '@diatonicuix/themes/material/avatar';
import badge from '@diatonicuix/themes/material/badge';
import base from '@diatonicuix/themes/material/base';
import blockui from '@diatonicuix/themes/material/blockui';
import breadcrumb from '@diatonicuix/themes/material/breadcrumb';
import button from '@diatonicuix/themes/material/button';
import card from '@diatonicuix/themes/material/card';
import carousel from '@diatonicuix/themes/material/carousel';
import cascadeselect from '@diatonicuix/themes/material/cascadeselect';
import checkbox from '@diatonicuix/themes/material/checkbox';
import chip from '@diatonicuix/themes/material/chip';
import colorpicker from '@diatonicuix/themes/material/colorpicker';
import confirmdialog from '@diatonicuix/themes/material/confirmdialog';
import confirmpopup from '@diatonicuix/themes/material/confirmpopup';
import contextmenu from '@diatonicuix/themes/material/contextmenu';
import datatable from '@diatonicuix/themes/material/datatable';
import dataview from '@diatonicuix/themes/material/dataview';
import datepicker from '@diatonicuix/themes/material/datepicker';
import dialog from '@diatonicuix/themes/material/dialog';
import divider from '@diatonicuix/themes/material/divider';
import dock from '@diatonicuix/themes/material/dock';
import drawer from '@diatonicuix/themes/material/drawer';
import editor from '@diatonicuix/themes/material/editor';
import fieldset from '@diatonicuix/themes/material/fieldset';
import fileupload from '@diatonicuix/themes/material/fileupload';
import floatlabel from '@diatonicuix/themes/material/floatlabel';
import galleria from '@diatonicuix/themes/material/galleria';
import iconfield from '@diatonicuix/themes/material/iconfield';
import iftalabel from '@diatonicuix/themes/material/iftalabel';
import image from '@diatonicuix/themes/material/image';
import imagecompare from '@diatonicuix/themes/material/imagecompare';
import inlinemessage from '@diatonicuix/themes/material/inlinemessage';
import inplace from '@diatonicuix/themes/material/inplace';
import inputchips from '@diatonicuix/themes/material/inputchips';
import inputgroup from '@diatonicuix/themes/material/inputgroup';
import inputnumber from '@diatonicuix/themes/material/inputnumber';
import inputotp from '@diatonicuix/themes/material/inputotp';
import inputtext from '@diatonicuix/themes/material/inputtext';
import knob from '@diatonicuix/themes/material/knob';
import listbox from '@diatonicuix/themes/material/listbox';
import megamenu from '@diatonicuix/themes/material/megamenu';
import menu from '@diatonicuix/themes/material/menu';
import menubar from '@diatonicuix/themes/material/menubar';
import message from '@diatonicuix/themes/material/message';
import metergroup from '@diatonicuix/themes/material/metergroup';
import multiselect from '@diatonicuix/themes/material/multiselect';
import orderlist from '@diatonicuix/themes/material/orderlist';
import organizationchart from '@diatonicuix/themes/material/organizationchart';
import overlaybadge from '@diatonicuix/themes/material/overlaybadge';
import paginator from '@diatonicuix/themes/material/paginator';
import panel from '@diatonicuix/themes/material/panel';
import panelmenu from '@diatonicuix/themes/material/panelmenu';
import password from '@diatonicuix/themes/material/password';
import picklist from '@diatonicuix/themes/material/picklist';
import popover from '@diatonicuix/themes/material/popover';
import progressbar from '@diatonicuix/themes/material/progressbar';
import progressspinner from '@diatonicuix/themes/material/progressspinner';
import radiobutton from '@diatonicuix/themes/material/radiobutton';
import rating from '@diatonicuix/themes/material/rating';
import ripple from '@diatonicuix/themes/material/ripple';
import scrollpanel from '@diatonicuix/themes/material/scrollpanel';
import select from '@diatonicuix/themes/material/select';
import selectbutton from '@diatonicuix/themes/material/selectbutton';
import skeleton from '@diatonicuix/themes/material/skeleton';
import slider from '@diatonicuix/themes/material/slider';
import speeddial from '@diatonicuix/themes/material/speeddial';
import splitbutton from '@diatonicuix/themes/material/splitbutton';
import splitter from '@diatonicuix/themes/material/splitter';
import stepper from '@diatonicuix/themes/material/stepper';
import steps from '@diatonicuix/themes/material/steps';
import tabmenu from '@diatonicuix/themes/material/tabmenu';
import tabs from '@diatonicuix/themes/material/tabs';
import tabview from '@diatonicuix/themes/material/tabview';
import tag from '@diatonicuix/themes/material/tag';
import terminal from '@diatonicuix/themes/material/terminal';
import textarea from '@diatonicuix/themes/material/textarea';
import tieredmenu from '@diatonicuix/themes/material/tieredmenu';
import timeline from '@diatonicuix/themes/material/timeline';
import toast from '@diatonicuix/themes/material/toast';
import togglebutton from '@diatonicuix/themes/material/togglebutton';
import toggleswitch from '@diatonicuix/themes/material/toggleswitch';
import toolbar from '@diatonicuix/themes/material/toolbar';
import tooltip from '@diatonicuix/themes/material/tooltip';
import tree from '@diatonicuix/themes/material/tree';
import treeselect from '@diatonicuix/themes/material/treeselect';
import treetable from '@diatonicuix/themes/material/treetable';
import virtualscroller from '@diatonicuix/themes/material/virtualscroller';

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
} satisfies Preset<MaterialBaseDesignTokens>;
